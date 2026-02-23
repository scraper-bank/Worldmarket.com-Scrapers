const axios = require('axios');
const cheerio = require('cheerio');
const fs = require('fs');
const { promisify } = require('util');

const API_KEY = 'YOUR-API_KEY';

/**
 * Generate output filename with current timestamp
 * @returns {string} Output filename
 */
function generateOutputFilename() {
    const now = new Date();
    const timestamp = now.getFullYear().toString() +
        (now.getMonth() + 1).toString().padStart(2, '0') +
        now.getDate().toString().padStart(2, '0') + '_' +
        now.getHours().toString().padStart(2, '0') +
        now.getMinutes().toString().padStart(2, '0') +
        now.getSeconds().toString().padStart(2, '0');
    return 'worldmarket_com_product_page_scraper_data_' + timestamp + '.jsonl';
}

// Configuration
const CONFIG = {
    maxRetries: 3,
    maxConcurrency: 1,
    timeout: 30000,
    outputFile: generateOutputFilename()
};

/**
 * Data pipeline for handling scraped data
 */
class DataPipeline {
    constructor(outputFile = CONFIG.outputFile) {
        this.itemsSeen = new Set();
        this.outputFile = outputFile;
        this.writeFile = promisify(fs.appendFile);
    }

    /**
     * Check if item is duplicate based on unique identifier
     * @param {Object} data - Scraped data object
     * @returns {boolean} - True if duplicate
     */
    isDuplicate(data) {
        const itemKey = data.url || JSON.stringify(data);
        if (this.itemsSeen.has(itemKey)) {
            console.warn('Duplicate item found, skipping:', typeof itemKey === 'string' ? itemKey.substring(0, 100) : itemKey);
            return true;
        }
        this.itemsSeen.add(itemKey);
        return false;
    }

    /**
     * Add scraped data to output file
     * @param {Object} scrapedData - Data to save
     */
    async addData(scrapedData) {
        if (!this.isDuplicate(scrapedData)) {
            try {
                const jsonLine = JSON.stringify(scrapedData) + '\n';
                await this.writeFile(this.outputFile, jsonLine, 'utf8');
                console.log('Saved item to', this.outputFile);
            } catch (error) {
                console.error('Error saving data:', error);
            }
        }
    }
}

/**
 * Extract structured data from HTML using Cheerio
 * @param {Object} $ - Cheerio instance
 * @param {string} urlStr - Source URL
 * @returns {Object|null} - Extracted data or null
 */
function extractData($, urlStr) {
    try {
        const makeAbsoluteURL = (link) => {
            if (!link) return "";
            if (link.startsWith("http://") || link.startsWith("https://")) return link;
            if (link.startsWith("//")) return "https:" + link;
            const domain = "https://www.worldmarket.com";
            if (link.startsWith("/")) return domain + link;
            return domain + "/" + link;
        };

        const detectCurrency = (priceText) => {
            const text = priceText.toUpperCase();
            const currencyMap = {
                "USD": "USD", "US$": "USD", "US $": "USD", "$": "USD",
                "EUR": "EUR", "€": "EUR",
                "GBP": "GBP", "£": "GBP", "GB£": "GBP",
                "JPY": "JPY", "¥": "JPY", "JP¥": "JPY",
                "CAD": "CAD", "CA$": "CAD", "C$": "CAD",
                "AUD": "AUD", "AU$": "AUD", "A$": "AUD",
                "CNY": "CNY", "CN¥": "CNY", "RMB": "CNY",
                "CHF": "CHF", "FR.": "CHF",
                "SEK": "SEK", "KR": "SEK",
                "NZD": "NZD", "NZ$": "NZD",
            };
            for (const [code, currency] of Object.entries(currencyMap)) {
                if (text.includes(code)) return currency;
            }
            return "USD";
        };

        const forceHighRes = (imgUrl) => {
            if (!imgUrl) return "";
            let updated = imgUrl.replace(/sw=\d+/g, "sw=2000").replace(/sh=\d+/g, "sh=2000");
            if (!updated.includes("sw=")) {
                updated += (updated.includes("?") ? "&" : "?") + "sw=2000&sh=2000";
            }
            const params = ["sm=fit", "sfrm=jpg", "q=80"];
            params.forEach(p => {
                const key = p.split("=")[0];
                if (!updated.includes(key + "=")) {
                    updated += "&" + p;
                }
            });
            return updated;
        };

        let productJSON = null;
        $("script[type='application/ld+json']").each((i, el) => {
            try {
                const json = JSON.parse($(el).text());
                const data = Array.isArray(json) ? json : [json];
                const found = data.find(item => item['@type'] === 'Product');
                if (found) productJSON = found;
            } catch (e) {}
        });

        const outputData = {};

        // Aggregate Rating
        const aggRating = {
            bestRating: null,
            ratingValue: null,
            reviewCount: null,
            worstRating: null,
        };
        if (productJSON?.aggregateRating) {
            const ar = productJSON.aggregateRating;
            if (ar.ratingValue) aggRating.ratingValue = parseFloat(ar.ratingValue);
            if (ar.reviewCount) aggRating.reviewCount = parseInt(ar.reviewCount);
        }
        if (aggRating.ratingValue === null) {
            const rawRating = $(".pr-snippet-stars").first().text();
            const match = rawRating.match(/[\d.]+/);
            if (match) aggRating.ratingValue = parseFloat(match[0]);
        }
        if (aggRating.reviewCount === null) {
            const rawCount = $(".pr-snippet-review-count").first().text();
            const match = rawCount.match(/\d+/);
            if (match) aggRating.reviewCount = parseInt(match[0]);
        }
        outputData.aggregateRating = aggRating;

        // Availability
        let availability = "in_stock";
        if (productJSON?.offers?.availability) {
            if (productJSON.offers.availability.toLowerCase().includes("outofstock")) {
                availability = "out_of_stock";
            }
        }
        outputData.availability = availability;

        // Brand
        let brand = productJSON?.brand?.name || $(".brand-name").first().text().trim() || "";
        outputData.brand = brand;

        // Category
        let category = productJSON?.category || $(".breadcrumb-custom").last().text().trim() || "";
        outputData.category = category;

        // Currency
        let currency = "USD";
        if (productJSON?.offers?.priceCurrency) {
            currency = productJSON.offers.priceCurrency;
        } else {
            currency = detectCurrency($(".price").first().text());
        }
        outputData.currency = currency;

        // Description
        let description = productJSON?.description || $(".pdp-feature-body").first().text().trim() || "";
        outputData.description = description;

        // Features
        const features = [];
        $(".pdp-feature[data-section-name='Shipping & Returns'] ul li").each((i, el) => {
            features.push($(el).text().trim());
        });
        outputData.features = features;

        // Images
        const finalImages = [];
        const seenImages = new Set();
        
        // Primary Carousel
        $(".primary-images .js-pdp-carousel .slick-slide img").each((i, el) => {
            let imgUrl = $(el).attr("xoriginal") || $(el).attr("src");
            if (imgUrl) {
                const absUrl = makeAbsoluteURL(forceHighRes(imgUrl));
                if (!seenImages.has(absUrl)) {
                    seenImages.add(absUrl);
                    finalImages.push({
                        url: absUrl,
                        altText: $(el).attr("alt") || ""
                    });
                }
            }
        });

        // Fallback Thumbnails
        if (finalImages.length === 0) {
            $(".primary-images-thumb .slick-slide img").each((i, el) => {
                let imgUrl = $(el).attr("src");
                if (imgUrl) {
                    const absUrl = makeAbsoluteURL(forceHighRes(imgUrl));
                    if (!seenImages.has(absUrl)) {
                        seenImages.add(absUrl);
                        let altText = $(el).attr("alt") || "";
                        if (altText.includes("image number 0")) {
                            altText = altText.replace("image number 0", "image number 1");
                        }
                        finalImages.push({ url: absUrl, altText });
                    }
                }
            });
        }

        // JSON Fallback
        if (finalImages.length === 0 && productJSON?.image) {
            const imgUrl = Array.isArray(productJSON.image) ? productJSON.image[0] : productJSON.image;
            const absUrl = makeAbsoluteURL(forceHighRes(imgUrl));
            if (!seenImages.has(absUrl)) {
                seenImages.add(absUrl);
                finalImages.push({ url: absUrl, altText: "" });
            }
        }
        outputData.images = finalImages;

        // Name
        outputData.name = productJSON?.name || $("h1.product-name").first().text().trim() || "";

        outputData.preDiscountPrice = null;

        // Price
        let price = 0;
        if (productJSON?.offers) {
            const offers = productJSON.offers;
            price = parseFloat(offers.lowPrice || offers.price || 0);
        }
        if (price === 0) {
            const priceEl = $(".price .value").first();
            const priceText = priceEl.attr("content") || priceEl.text();
            const match = priceText.match(/[\d.,]+/);
            if (match) {
                price = parseFloat(match[0].replace(/,/g, ""));
            }
        }
        outputData.price = price;

        // Product ID
        const productID = productJSON?.sku || $(".product-id").first().text().trim() || "";
        outputData.productId = productID;

        // Reviews
        const reviews = [];
        const processReviewData = (data) => {
            let revs = data.review || [];
            if (!Array.isArray(revs)) revs = [revs];
            
            revs.forEach(r => {
                const authorName = typeof r.author === 'object' ? r.author.name : r.author;
                const ratingVal = parseFloat(r.reviewRating?.ratingValue || 0);
                if (authorName || r.reviewBody) {
                    reviews.push({
                        author: (authorName || "").trim(),
                        content: (r.reviewBody || "").trim(),
                        date: r.datePublished || "",
                        rating: ratingVal,
                        title: (r.name || "").trim()
                    });
                }
            });
        };

        $("script[type='application/ld+json']").each((i, el) => {
            try {
                const json = JSON.parse($(el).text());
                if (Array.isArray(json)) {
                    json.forEach(item => processReviewData(item));
                } else {
                    processReviewData(json);
                }
            } catch (e) {}
        });

        if (reviews.length === 0) {
            $(".pr-review").each((i, el) => {
                const s = $(el);
                const ratingText = s.find(".pr-snippet-rating-decimal").first().text().trim();
                const ratingMatch = ratingText.match(/\d+(\.\d+)?/);
                const ratingVal = ratingMatch ? parseFloat(ratingMatch[0]) : 0.0;

                const dateVal = s.find(".pr-rd-author-submission-date").attr("data-datetime") || "";
                let author = s.find(".pr-rd-author-nickname").text().trim();
                author = author.replace(/^By[\s\u00A0]+/i, "").trim();

                const content = s.find(".pr-rd-description-text").text().trim();
                const title = s.find(".pr-rd-review-headline").text().trim();

                if (author || content) {
                    reviews.push({
                        author,
                        content,
                        date: dateVal,
                        rating: ratingVal,
                        title
                    });
                }
            });
        }
        outputData.reviews = reviews;

        // Seller
        outputData.seller = {
            name: "World Market",
            rating: null,
            url: "https://www.worldmarket.com"
        };

        // Serial Numbers
        const serialNumbers = [];
        if (productID) {
            serialNumbers.push({ type: "SKU", value: productID });
        }
        outputData.serialNumbers = serialNumbers;
        outputData.specifications = [];

        const canonical = $("link[rel='canonical']").attr("href");
        outputData.url = makeAbsoluteURL(canonical || urlStr);
        outputData.videos = [];

        return outputData;
    } catch (error) {
        console.error('Error extracting data from', urlStr, ':', error);
        return null;
    }
}

/**
 * Create axios instance with proper configuration
 */
function createAxiosInstance() {
    return axios.create({
        timeout: CONFIG.timeout,
        headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
    });
}

/**
 * Scrape a single page with retry logic
 * @param {string} url - URL to scrape
 * @param {DataPipeline} pipeline - Data pipeline instance
 * @param {number} retries - Number of retries
 */
async function scrapePage(url, pipeline, retries = CONFIG.maxRetries) {
    const axiosInstance = createAxiosInstance();
    
    const payload = {
        api_key: API_KEY,
        url: url,
        optimize_request: true 
    };

    let success = false;
    let attempts = 0;

    while (attempts <= retries && !success) {
        try {
            const proxyUrl = 'https://proxy.scrapeops.io/v1/?' + new URLSearchParams(payload);
            const response = await axiosInstance.get(proxyUrl);

            if (response.status === 200) {
                const $ = cheerio.load(response.data);
                const scrapedData = extractData($, url);
                
                if (scrapedData) {
                    await pipeline.addData(scrapedData);
                    success = true;
                    console.log('Successfully scraped:', url);
                } else {
                    console.warn('No data extracted from:', url);
                }
            } else {
                console.warn('Request failed for', url, 'with status', response.status);
            }
        } catch (error) {
            console.error('Exception scraping', url, ':', error.message);
            if (attempts < retries) {
                const delay = Math.pow(2, attempts) * 1000;
                console.log('Retrying in', delay, 'ms...');
                await new Promise(resolve => setTimeout(resolve, delay));
            }
        } finally {
            attempts++;
        }
    }

    if (!success) {
        console.error('Failed to scrape', url, 'after', retries, 'retries');
    }
}

/**
 * Scrape multiple URLs concurrently with controlled concurrency
 * @param {string[]} urls - Array of URLs to scrape
 * @param {number} maxConcurrency - Maximum concurrent requests
 * @param {number} maxRetries - Maximum retries per URL
 * @param {string} outputFile - Output file path
 */
async function concurrentScraping(urls, maxConcurrency = CONFIG.maxConcurrency, maxRetries = CONFIG.maxRetries, outputFile = CONFIG.outputFile) {
    const pipeline = new DataPipeline(outputFile);
    for (let i = 0; i < urls.length; i += maxConcurrency) {
        const batch = urls.slice(i, i + maxConcurrency);
        const promises = batch.map(url => scrapePage(url, pipeline, maxRetries));
        try {
            await Promise.all(promises);
            console.log('Completed batch', Math.floor(i / maxConcurrency) + 1, 'of', Math.ceil(urls.length / maxConcurrency));
        } catch (error) {
            console.error('Error in batch processing:', error);
        }
    }
}

/**
 * Main execution function
 */
async function main() {
    const urls = [
        'https://www.worldmarket.com/p/coupe-white-porcelain-dinnerware-collection-SET1305.html',
    ];

    console.log('Starting concurrent scraping with NodeJS Cheerio & Axios...');
    console.log('URLs to scrape:', urls.length);
    console.log('Max concurrency:', CONFIG.maxConcurrency);
    console.log('Output file:', CONFIG.outputFile);

    try {
        await concurrentScraping(urls, CONFIG.maxConcurrency, CONFIG.maxRetries, CONFIG.outputFile);
        console.log('Scraping completed successfully!');
    } catch (error) {
        console.error('Scraping failed:', error);
        process.exit(1);
    }
}

if (require.main === module) {
    main().catch(console.error);
}

module.exports = { extractData, scrapePage, concurrentScraping, DataPipeline };