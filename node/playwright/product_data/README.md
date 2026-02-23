# Worldmarket Product Data Scraper - Playwright (Node.js)

Automate the extraction of detailed product information from Worldmarket using Node.js and Playwright. This scraper is designed to navigate product pages, handle dynamic content, and extract structured data including pricing, availability, and detailed specifications using a robust extraction pipeline.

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
- **Pricing & Availability**: Current Price (number), Pre-discount Price (number/null), Currency (string), and Availability status (string)
- **Media**: Product Images (array of objects with URLs and alt text) and Videos (array)
- **Ratings & Reviews**: Aggregate Rating (object with value, count, and scale) and detailed Reviews (array of objects)
- **Product Details**: Full Description (string), Category (string), Features (array), and Specifications (array)
- **Metadata**: Source URL (string) and Serial Numbers (array)
- **Seller Information**: Seller details (object)

## Quick Start

### Prerequisites

- Node.js 14 or higher
- pip package manager (for Python) or npm (for Node.js)

### Installation

1. Install required dependencies:

```bash
npm install playwright cheerio
```

2. Get your ScrapeOps API key from [https://scrapeops.io/app/register/ai-scraper](https://scrapeops.io/app/register/ai-scraper)

3. Update the API key in the scraper:

```javascript
const API_KEY = "YOUR-API-KEY";
```

### Running the Scraper

1. Navigate to the scraper directory:

```bash
cd node/playwright/product_data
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

- `https://www.worldmarket.com/p/*.html` (Individual product pages)
- `https://www.worldmarket.com/product/*.do` (Legacy product URL structures)
- General Worldmarket product detail pages.

**Example URL:** `https://www.worldmarket.com/p/coupe-white-porcelain-dinnerware-collection-SET1305.html`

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
| `aggregateRating` | object | Object containing nested fields (ratingValue, reviewCount, etc.) |
| `availability` | string | Stock status (e.g., "out_of_stock", "in_stock") |
| `brand` | string | The brand name of the product |
| `category` | string | Product category breadcrumb or classification |
| `currency` | string | Three-letter currency code (e.g., USD) |
| `description` | string | Full text description of the product |
| `features` | array | List of key product features |
| `images` | array | Array of objects containing image URLs and alt text |
| `name` | string | Full product title |
| `preDiscountPrice` | null | The original price before discounts (if available) |
| `price` | number | The current selling price |
| `productId` | string | Unique identifier/SKU for the product |
| `reviews` | array | List of individual customer review objects |
| `seller` | object | Details about the merchant selling the item |
| `serialNumbers` | array | List of identifiers or GTINs |
| `specifications` | array | List of technical specs or dimensions |
| `url` | string | The source URL of the scraped page |
| `videos` | array | List of product video links |

### Field Descriptions

- **aggregateRating** (object): Contains nested data including `ratingValue` (the average score), `reviewCount` (total number of reviews), and the `bestRating`/`worstRating` scales.
- **availability** (string): Current inventory status, typically "in_stock" or "out_of_stock".
- **brand** (string): The manufacturer or brand name, e.g., "World Market".
- **category** (string): The primary category the product belongs to, such as "Dinnerware Collections".
- **currency** (string): The currency used for the price (e.g., "USD").
- **description** (string): The long-form text description provided on the product page.
- **features** (array): Contains a list of bullet points or highlighted features of the item.
- **images** (array): Contains a list of object items, each with a `url` and `alt_text`.
- **name** (string): The descriptive name of the product.
- **preDiscountPrice** (null): Represents the MSRP or original price; may be null if no discount is active.
- **price** (number): The actual numeric price value.
- **productId** (string): The internal World Market ID, such as "SET1305".
- **reviews** (array): Contains a list of object items representing individual user feedback.
- **seller** (object): Contains nested data regarding the merchant's name and ID.
- **serialNumbers** (array): Contains a list of object items representing UPCs or GTINs.
- **specifications** (array): Contains a list of technical details or material info.
- **url** (string): The canonical URL of the product.
- **videos** (array): Contains a list of video URLs associated with the product.

### Field Details
- **Images**: Each object in the array follows the schema `{ "url": "string", "alt_text": "string" }`.
- **Aggregate Rating**: Follows standard Schema.org structure for ratings.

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

This scraper uses **Playwright** combined with **playwright-extra** and the **Stealth Plugin** to automate a headless Chromium browser. 

1. **Initialization**: It configures a browser instance with stealth capabilities to mimic human behavior and reduce detection.
2. **Navigation**: The scraper visits the provided Worldmarket product URL, handling timeouts and page loads.
3. **Extraction**: Once the page is loaded, the HTML content is passed to **Cheerio**. Cheerio is used for its high-speed parsing capabilities to locate specific CSS selectors for product names, prices, and JSON-LD metadata blocks.
4. **Data Processing**: The `extractData` function cleans the text, parses currency symbols, and structures the raw HTML into a clean JSON object.
5. **Pipeline**: A `DataPipeline` class manages the output, ensuring that duplicates are filtered and that data is saved incrementally to a `.jsonl` file to prevent data loss during long runs.

## Error Handling & Troubleshooting

### Common Issues
- **Timeouts**: Worldmarket pages can be heavy. If the scraper fails, try increasing the `timeout` value in the `CONFIG` object.
- **Selector Changes**: If fields return `null`, the website's HTML structure may have changed. Inspect the page and update the selectors in the `extractData` function.
- **IP Blocks**: If you receive 403 or 407 errors, ensure your ScrapeOps API key is correct and that you are utilizing the residential proxy configuration.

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