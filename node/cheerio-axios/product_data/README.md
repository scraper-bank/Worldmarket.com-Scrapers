# Worldmarket Product Data Scraper - Cheerio (Node.js)

This Node.js scraper efficiently extracts detailed product information from Worldmarket using the Axios and Cheerio libraries. It is designed to handle product details, pricing, availability, and reviews while utilizing the ScrapeOps Proxy API to bypass anti-bot protections and ensure reliable data collection.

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

- **Product Identity**: Name (string), Product ID (string), Brand (string), and Category (string)
- **Pricing & Availability**: Current Price (number), Currency (string), Pre-discount Price (null/number), and Availability status (string)
- **Visual Media**: Images (array of objects containing URLs and alt text) and Videos (array)
- **Product Details**: Description (string), Features (array of strings), and Specifications (array)
- **Ratings & Reviews**: Aggregate Rating (object with rating value and count) and individual Reviews (array of objects including author, content, and rating)
- **Seller Info**: Seller name and URL (object)
- **Identifiers**: Serial Numbers/SKUs (array of objects)
- **Source Metadata**: Page URL (string)

## Quick Start

### Prerequisites

- Node.js 14 or higher
- pip package manager (for Python) or npm (for Node.js)

### Installation

1. Install required dependencies:

```bash
npm install cheerio axios
```

2. Get your ScrapeOps API key from [https://scrapeops.io/app/register/ai-scraper](https://scrapeops.io/app/register/ai-scraper)

3. Update the API key in the scraper:

```javascript
const API_KEY = "YOUR-API-KEY";
```

### Running the Scraper

1. Navigate to the scraper directory:

```bash
cd node/cheerio-axios/product_data
```

2. Edit the URLs in `scraper/worldmarket_scraper_product_data_v1.js`:

```javascript
// In worldmarket_scraper_product_data_v1.js
const url = "https://www.worldmarket.com/p/coupe-white-porcelain-dinnerware-collection-SET1305.html";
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

- `https://www.worldmarket.com/p/*` (Individual product pages)
- `https://www.worldmarket.com/product/*` (Alternative product structures)
- `https://www.worldmarket.com/category/*` (When targeting specific product items within categories)

Example valid URL: `https://www.worldmarket.com/p/coupe-white-porcelain-dinnerware-collection-SET1305.html`

## Configuration

### Scraper Parameters

The scraper supports several configuration options. See the scraper code for available parameters.

### ScrapeOps Configuration

The scraper can use ScrapeOps for anti-bot protection and request optimization:

```javascript
// ScrapeOps proxy configuration
const proxyUrl = `https://proxy.scrapeops.io/v1/?api_key=${API_KEY}&url=${encodeURIComponent(targetUrl)}`;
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
| `aggregateRating` | object | Object containing nested fields (ratingValue, reviewCount) |
| `availability` | string | Current stock status (e.g., "out_of_stock") |
| `brand` | string | The manufacturer or brand name |
| `category` | string | Breadcrumb or category path |
| `currency` | string | 3-letter currency code (e.g., USD) |
| `description` | string | Full text product description |
| `features` | array | Array of strings highlighting key product features |
| `images` | array | Array of objects with image URLs and alt text |
| `name` | string | Full product title |
| `preDiscountPrice` | null | The original price before sales, if applicable |
| `price` | number | Current selling price |
| `productId` | string | Unique product identifier |
| `reviews` | array | Array of objects containing reviewer details and content |
| `seller` | object | Object containing seller name and website |
| `serialNumbers` | array | Array of objects containing SKUs or other IDs |
| `specifications` | array | List of technical specifications |
| `url` | string | The source URL of the scraped product |
| `videos` | array | List of video links associated with the product |

### Field Descriptions

- **aggregateRating** (object): Contains nested data including `ratingValue` (float) and `reviewCount` (integer).
- **availability** (string): Indicates if the item is in stock or out of stock.
- **brand** (string): The brand associated with the item (e.g., World Market).
- **category** (string): The primary category the product belongs to.
- **currency** (string): The currency used for the price (e.g., USD).
- **description** (string): The primary marketing text for the product.
- **features** (array): Contains a list of string items such as shipping and return rules.
- **images** (array): Contains a list of objects, each with a `url` and `altText`.
- **name** (string): The display name of the product.
- **preDiscountPrice** (null): Usually null unless a "was" price is detected.
- **price** (number): The numeric value of the current price.
- **productId** (string): The unique internal ID (e.g., SET1305).
- **reviews** (array): Contains a list of objects with `author`, `content`, `date`, `rating`, and `title`.
- **seller** (object): Contains the seller's name and homepage URL.
- **serialNumbers** (array): Contains a list of object items, typically identifying the SKU.
- **specifications** (array): Contains a list of technical product details.
- **url** (string): The canonical URL of the product page.
- **videos** (array): Contains a list of video assets if present on the page.

### Field Details
- **reviews**: The `rating` field within the reviews array is normalized (e.g., 555 might represent a 5-star rating depending on site-specific encoding).
- **images**: URLs are converted to absolute URLs automatically by the scraper logic.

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

This scraper uses a static extraction approach combined with a robust data pipeline.
1. **Navigation**: It uses `axios` to send HTTP requests. Instead of hitting Worldmarket directly, it routes requests through the ScrapeOps Proxy API to manage IP rotation.
2. **Extraction**: Once the HTML is retrieved, `cheerio` loads the document. The `extractData` function uses CSS selectors to find specific elements (like `.product-name` or `.price-sales`).
3. **Data Processing**: The scraper includes a `DataPipeline` class that handles deduplication (using a `Set` of URLs) and writes the results line-by-line into a `.jsonl` file.
4. **URL Normalization**: A helper function `makeAbsoluteURL` ensures all relative links (images, seller URLs) are converted to full, valid URLs.
5. **Currency Detection**: The script includes a specialized `detectCurrency` function to parse currency symbols into ISO codes.

## Error Handling & Troubleshooting

- **403 Forbidden / 429 Too Many Requests**: This usually indicates the anti-bot system has flagged the IP. Ensure your ScrapeOps API key is active and consider increasing the `maxRetries` in the `CONFIG` object.
- **Selector Mismatch**: If the output fields are empty, Worldmarket may have updated their HTML structure. Inspect the page and update the selectors in the `extractData` function.
- **Network Timeouts**: If requests fail frequently, increase the `timeout` value in the `CONFIG` object.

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

- [Playwright - Product Data](./node/playwright/product_data/README.md)
- [Puppeteer - Product Data](./node/puppeteer/product_data/README.md)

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