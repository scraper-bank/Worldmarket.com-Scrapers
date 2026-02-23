# Worldmarket Product Search Scraper - Puppeteer (Node.js)

This high-performance Node.js scraper allows you to extract comprehensive search results and product listings from Worldmarket. Utilizing Puppeteer and the ScrapeOps residential proxy network, it efficiently handles dynamic content and bypasses anti-bot measures to collect structured product data, pricing, and availability.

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

- **Brand**: The brand name of the product (string)
- **Breadcrumbs**: Navigation path for the current search/category context (array)
- **Description**: Search page or category descriptive text (string)
- **Features**: Highlighted product features or attributes (array)
- **Pagination**: Current page, next page URLs, and navigation state (object)
- **Products**: Detailed list of items including:
    - Product Name and ID
    - Price (number) and Pre-discount price
    - Ratings (value, count, best/worst)
    - Availability status
    - Image URLs and Alt text (array)
    - Product Variants (colors, options, swatch images)
    - Badges (e.g., "World Market Exclusive")
- **Search Metadata**: Information regarding the search query and total results (object)
- **Seller Information**: Details about the merchant (object)
- **Specifications & Videos**: Technical details and media links associated with listings (arrays)

## Quick Start

### Prerequisites

- Node.js 14 or higher
- pip package manager (for Python) or npm (for Node.js)

### Installation

1. Install required dependencies:

```bash
npm install puppeteer-extra puppeteer-extra-plugin-stealth puppeteer cheerio
```

2. Get your ScrapeOps API key from [https://scrapeops.io/app/register/ai-scraper](https://scrapeops.io/app/register/ai-scraper)

3. Update the API key in the scraper:

```javascript
const API_KEY = "YOUR-API-KEY";
```

### Running the Scraper

1. Navigate to the scraper directory:

```bash
cd node/puppeteer/product_search
```

2. Edit the URLs in `scraper/worldmarket_scraper_product_search_v1.js`:

```javascript
// In worldmarket_scraper_product_search_v1.js
const url = "https://www.worldmarket.com/search?q=sofas+&search-button=&lang=en_US";
```

3. Run the scraper:

```bash
node worldmarket_scraper_product_search_v1.js
```

The scraper will generate a timestamped JSONL file (e.g., `Worldmarket_com_product_search_page_scraper_data_20260114_120000.jsonl`) containing all extracted data.

### Example Output

See `example-data/product_search.json` for a sample of the extracted data structure.

## Supported URLs

The scraper supports the following URL patterns:

- `https://www.worldmarket.com`
- `https://www.worldmarket.com/search?q=[QUERY]`
- `https://www.worldmarket.com/search?q=sofas+&search-button=&lang=en_US`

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
| `brand` | string | String value |
| `breadcrumbs` | array | Array of objects |
| `description` | string | String value |
| `features` | array | Array |
| `pagination` | object | Object containing nested fields |
| `products` | array | Array of objects |
| `recommendations` | object | Object containing nested fields |
| `reviews` | array | Array |
| `searchMetadata` | object | Object containing nested fields |
| `seller` | object | Object containing nested fields |
| `serialNumbers` | array | Array |
| `specifications` | array | Array |
| `videos` | array | Array |

### Field Descriptions

- **brand** (string): World Market
- **breadcrumbs** (array): Contains a list of object items including name and URL.
- **description** (string): Textual description of the search results or category.
- **features** (array): List of key features extracted.
- **pagination** (object): Contains `currentPage`, `hasNextPage`, and `nextPageUrl`.
- **products** (array): List of product objects containing `name`, `price`, `productId`, and `images`.
- **recommendations** (object): Data regarding suggested products.
- **reviews** (array): List of review summaries if present on the search page.
- **searchMetadata** (object): Meta-information about the search query.
- **seller** (object): Information about the product seller.
- **serialNumbers** (array): List of SKU or serial identifiers.
- **specifications** (array): List of technical specifications.
- **videos** (array): List of video URLs associated with the products.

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

This scraper uses **Puppeteer** with the **Stealth Plugin** to launch a headless browser instance that mimics human behavior. It navigates to the specified Worldmarket search URL and waits for the dynamic content to load. Once the page is ready, the HTML is passed to **Cheerio** for efficient parsing. The script identifies product containers and extracts structured data such as prices, ratings, and variant options. Finally, the **DataPipeline** class handles deduplication and saves the results into a JSONL file incrementally to ensure data safety and low memory overhead.

## Error Handling & Troubleshooting

- **Timeout Errors**: If the page fails to load, increase the `CONFIG.timeout` value.
- **Selector Failures**: If Worldmarket updates their website layout, the CSS selectors in the `extractData` function may need updating.
- **Rate Limiting**: If you receive 403 or 429 errors, ensure your ScrapeOps API key is valid and consider reducing concurrency.
- **Empty Results**: Verify the URL in a standard browser to ensure the search query actually returns products.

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

This repository provides multiple implementations for scraping Worldmarket Product Search pages:

### Python Implementations

- [BeautifulSoup - Product Search](./python/BeautifulSoup/product_search/README.md)
- [Playwright - Product Search](./python/playwright/product_search/README.md)
- [Selenium - Product Search](./python/selenium/product_search/README.md)

### Node.js Implementations

- [Cheerio - Product Search](./node/cheerio-axios/product_search/README.md)
- [Playwright - Product Search](./node/playwright/product_search/README.md)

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
- **Example Output**: See `example-data/product_search.json` for sample data structure
- **Scraper Code**: See `scraper/worldmarket_scraper_product_search_v1.js` for implementation details

## License

This scraper is provided as-is for educational and commercial use. Please ensure compliance with Worldmarket's Terms of Service and robots.txt when using this scraper.