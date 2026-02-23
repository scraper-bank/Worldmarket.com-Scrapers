# Worldmarket Product Data Scraper - Puppeteer (Node.js)

This Node.js scraper uses Puppeteer and the ScrapeOps Proxy SDK to efficiently extract comprehensive product information from Worldmarket. It handles JavaScript rendering, navigates product pages, and extracts detailed metadata including pricing, availability, and reviews into structured JSONL format.

## Table of Contents

- [What This Scraper Extracts](#what-this-scraper-extracts)
- [Quick Start](#quick-start)
- [Supported URLs](#supported-urls)
- [Configuration](#configuration)
- [Output Schema](#output-schema)
- [Anti-Bot Protection](#anti-bot-protection)
- [How It Works](#how-it-works)
- [Error Handling & Troubleshooting](#error-handling--troubleshooting)
- [Alternative Implementations](#alternative-implementations)

## What This Scraper Extracts

- **Product Identity**: Name (string), Product ID (string), and Brand (string)
- **Pricing & Currency**: Current Price (number), Pre-discount Price (number/null), and Currency (string)
- **Availability**: Stock status (string)
- **Categorization**: Product category hierarchy (string)
- **Media**: High-resolution Images (array of objects with URLs and Alt Text) and Videos (array)
- **Descriptions**: Full product description (string) and Features (array)
- **Ratings & Reviews**: Aggregate rating values, review counts, and individual review details (array)
- **Technical Data**: Specifications (array), Serial Numbers/SKUs (array), and Seller information (object)
- **Source Metadata**: Original Product URL (string)

## Quick Start

### Prerequisites

- Node.js 14 or higher
- pip package manager (for Python) or npm (for Node.js)

### Installation

1. Install required dependencies:

```bash
npm install puppeteer cheerio
```

2. Get your ScrapeOps API key from [https://scrapeops.io/app/register/ai-scraper](https://scrapeops.io/app/register/ai-scraper)

3. Update the API key in the scraper:

```javascript
const API_KEY = "YOUR-API-KEY";
```

### Running the Scraper

1. Navigate to the scraper directory:

```bash
cd node/puppeteer/product_data
```

2. Edit the URLs in `scraper/worldmarket_scraper_product_data_v1.js`:

```javascript
// In worldmarket_scraper_product_data_v1.js
const url = "https://example.com/product";
```

3. Run the scraper:

```bash
node worldmarket_scraper_product_data_v1.js
```

The scraper will generate a timestamped JSONL file (e.g., `Worldmarket_com_product_data_page_scraper_data_20260114_120000.jsonl`) containing all extracted data.

### Example Output

See `example-data/product_data.json` for a sample of the extracted data structure.

## Supported URLs

The scraper supports the following URL patterns:

- `https://www.worldmarket.com`
- `https://www.worldmarket.com/`
- `https://www.worldmarket.com/p/coupe-white-porcelain-dinnerware-collection-SET1305.html`

Example URL: `https://www.worldmarket.com`

## Configuration

### Scraper Parameters

The scraper supports several configuration options. See the scraper code for available parameters.

### ScrapeOps Configuration

The scraper can use ScrapeOps for anti-bot protection and request optimization:

```javascript
// ScrapeOps proxy configuration
const proxyUrl = `https://proxy.scrapeops.io/v1/?api_key=${API_KEY}`;
```

**ScrapeOps Features:**
- Proxy rotation (may help reduce IP blocking)
- Request header optimization (can help reduce detection)
- Rate limiting management
- Note: CAPTCHA challenges may occur depending on site behavior and cannot be guaranteed to be resolved automatically

## Output Schema

The scraper outputs data in JSONL format (one JSON object per line). Each object contains:

| Field | Type | Description |
| :--- | :--- | :--- |
| `aggregateRating` | object | Object containing nested fields |
| `availability` | string | String value |
| `brand` | string | String value |
| `category` | string | String value |
| `currency` | string | String value |
| `description` | string | String value |
| `features` | array | Array |
| `images` | array | Array of objects |
| `name` | string | String value |
| `preDiscountPrice` | null | null value |
| `price` | number | Numeric value |
| `productId` | string | String value |
| `reviews` | array | Array of objects |
| `seller` | object | Object containing nested fields |
| `serialNumbers` | array | Array of objects |
| `specifications` | array | Array |
| `url` | string | String value |
| `videos` | array | Array |

### Field Descriptions

- **aggregateRating** (object): Contains nested data including ratingValue, reviewCount, and bestRating.
- **availability** (string): Current stock status, e.g., "out_of_stock" or "in_stock".
- **brand** (string): The brand name, typically "World Market".
- **category** (string): The breadcrumb or primary category the product belongs to.
- **currency** (string): The 3-letter currency code (e.g., USD).
- **description** (string): Comprehensive text description of the product.
- **features** (array): Contains a list of bullet points or product features.
- **images** (array): List of objects containing `url` and `altText` for product photos.
- **name** (string): The full title of the product.
- **preDiscountPrice** (null): The original price before sales; null if no discount is active.
- **price** (number): The current selling price.
- **productId** (string): The unique internal identifier or SKU for the product.
- **reviews** (array): Contains a list of individual user review objects.
- **seller** (object): Details about the merchant selling the item.
- **serialNumbers** (array): List of SKUs or secondary identifiers.
- **specifications** (array): Detailed technical specs or dimensions.
- **url** (string): The canonical URL of the scraped product page.
- **videos** (array): List of video URLs associated with the product.

### Field Details
- **Images Array**: Each object in the `images` array contains a direct link to a high-resolution JPG and its corresponding descriptive alt text.
- **Aggregate Rating**: Includes `ratingValue` (float), `reviewCount` (integer), and the rating scale (1-5).

## Anti-Bot Protection

This scraper can integrate with ScrapeOps to help handle Worldmarket's anti-bot measures:

### Why ScrapeOps?

Worldmarket may employ various anti-scraping measures including:
- Rate limiting and IP blocking
- Browser fingerprinting
- CAPTCHA challenges (may occur depending on site behavior)
- JavaScript rendering requirements
- Request pattern analysis

### ScrapeOps Integration

The scraper can use ScrapeOps proxy service which may provide:

1. **Proxy Rotation**: May help distribute requests across multiple IP addresses
2. **Request Optimization**: May optimize headers and request patterns to reduce detection
3. **Retry Logic**: Built-in retry mechanism with exponential backoff

**Note**: Anti-bot measures vary by site and may change over time. CAPTCHA challenges may occur and cannot be guaranteed to be resolved automatically. Using proxies and browser automation can help reduce blocking, but effectiveness depends on the target site's specific anti-bot measures.

### Getting Started with ScrapeOps

1. Sign up for a free account at [https://scrapeops.io/app/register/ai-scraper](https://scrapeops.io/app/register/ai-scraper)
2. Get your API key from the dashboard
3. Replace `YOUR-API-KEY` in the scraper code
4. The scraper can use ScrapeOps for requests (if configured)

**Free Tier**: ScrapeOps offers a generous free tier perfect for testing and small-scale scraping.

## How It Works

This scraper utilizes **Puppeteer** with the **Stealth Plugin** to emulate a real user browser, which is essential for bypassing basic bot detection on Worldmarket. 

1. **Initialization**: It launches a headless Chromium instance and configures a residential proxy via the ScrapeOps gateway.
2. **Navigation**: The scraper visits the product URL and waits for the DOM to load.
3. **Extraction**: Once the page is ready, it uses **Cheerio** to parse the HTML content. It targets specific selectors for product names, prices, and JSON-LD metadata blocks where available.
4. **Data Processing**: It cleans strings (stripping HTML), converts relative URLs to absolute ones, and structures the data into a clean JSON format.
5. **Persistence**: The `DataPipeline` class checks for duplicates and appends each product as a new line in a `.jsonl` file, ensuring data safety even if the process is interrupted.

## Error Handling & Troubleshooting

- **Timeout Errors**: If the page fails to load within 180 seconds, the scraper will log a timeout. Increase `CONFIG.timeout` if the connection is slow.
- **Selector Failures**: If Worldmarket updates their website layout, selectors may return empty. Check the `stripHTML` and `makeAbsoluteURL` helpers to ensure they are receiving valid input.
- **Rate Limiting**: If you receive 403 or 429 errors, ensure your ScrapeOps API key is valid and that you are using the residential proxy configuration.

### Debugging

Enable detailed logging:

```javascript
// Enable debug logging
console.log('Debug mode enabled');
```

This will show:
- Request URLs and responses
- Extraction steps
- Parsing errors
- Retry attempts

### Retry Logic

The scraper includes retry logic with configurable retry attempts and exponential backoff.

## Alternative Implementations

This repository provides multiple implementations for scraping Worldmarket Product Data pages:

### Python Implementations

- [BeautifulSoup - Product Data](./python/BeautifulSoup/product_data/README.md)
- [Playwright - Product Data](./python/playwright/product_data/README.md)
- [Selenium - Product Data](./python/selenium/product_data/README.md)

### Node.js Implementations

- [Cheerio - Product Data](./node/cheerio-axios/product_data/README.md)
- [Playwright - Product Data](./node/playwright/product_data/README.md)

### Choosing the Right Implementation

**Use BeautifulSoup/Cheerio** when:
- You need fast, lightweight scraping
- JavaScript rendering is not required
- You want minimal dependencies
- You're scraping simple HTML pages

**Use Playwright** when:
- You need modern browser automation with excellent API
- You want built-in waiting and auto-waiting features
- You need cross-browser support (Chromium, Firefox, WebKit)
- You want reliable network interception

**Use Puppeteer** when:
- You only need Chromium/Chrome support
- You want a mature, stable API
- You need Chrome DevTools Protocol features
- You prefer a smaller dependency footprint

**Use Selenium** when:
- You need maximum browser compatibility
- You're working with legacy systems
- You need WebDriver standard compliance
- You want the most widely-used framework


## Performance Considerations

### Concurrency

The scraper supports concurrent requests. See the scraper code for configuration options.

**Recommendations:**
- Start with minimal concurrency for testing
- Gradually increase based on your ScrapeOps plan limits
- Monitor for rate limiting or blocking

### Output Format

Data is saved in JSONL format (one JSON object per line):
- Efficient for large datasets
- Easy to process line-by-line
- Can be imported into databases or data processing tools
- Each line is a complete, valid JSON object

### Memory Usage

The scraper processes data incrementally:
- Products are written to file immediately after extraction
- No need to load entire dataset into memory
- Suitable for scraping large pages

## Best Practices

1. **Respect Rate Limits**: Use appropriate delays and concurrency settings
2. **Monitor ScrapeOps Usage**: Track your API usage in the ScrapeOps dashboard
3. **Handle Errors Gracefully**: Implement proper error handling and logging
4. **Validate URLs**: Ensure URLs are valid Worldmarket pages before scraping
5. **Update Selectors**: Worldmarket may change HTML structure; update selectors as needed
6. **Test Regularly**: Test scrapers regularly to catch breaking changes early

## Support & Resources

- **ScrapeOps Documentation**: [https://scrapeops.io/docs/intro/](https://scrapeops.io/docs/intro/)
- **Framework Documentation**: See framework-specific documentation
- **Example Output**: See `example-data/product_data.json` for sample data structure
- **Scraper Code**: See `scraper/worldmarket_scraper_product_data_v1.js` for implementation details

## License

This scraper is provided as-is for educational and commercial use. Please ensure compliance with Worldmarket's Terms of Service and robots.txt when using this scraper.