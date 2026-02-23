# Worldmarket Product Search Scraper - Cheerio (Node.js)

This efficient Node.js scraper allows you to extract comprehensive product listing data from Worldmarket search result pages. Built with Cheerio and Axios, it is designed to parse search results quickly while integrating with ScrapeOps for enhanced reliability against anti-bot measures.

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

- **breadcrumbs** (array): Navigation path leading to the current search result.
- **pagination** (object): Details on current page, total pages, and next/previous page URLs.
- **products** (array): Core product data including:
    - Name and Product ID
    - Price and Price Range (min/max)
    - Availability status and messages
    - Images (primary and additional gallery images)
    - Aggregate Ratings (rating value and review count)
    - Badges (e.g., "World Market Exclusive")
    - Category and Brand information
- **recommendations** (object): Suggested products or categories based on the search.
- **relatedSearches** (array): List of similar search terms suggested by the site.
- **searchMetadata** (object): Metadata regarding the search query and result count.
- **sponsoredProducts** (array): List of promoted items appearing in the search results.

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
cd node/cheerio-axios/product_search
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

- `https://www.worldmarket.com/search?q=[QUERY]`
- `https://www.worldmarket.com/[CATEGORY-PATH]` (if it renders as a product list)
- `https://www.worldmarket.com/search?q=sofas+&search-button=&lang=en_US`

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
| `breadcrumbs` | array | Array of objects containing name and url for site navigation |
| `pagination` | object | Object containing currentPage, totalPages, and navigation links |
| `products` | array | Array of objects representing individual product listings |
| `recommendations` | object | Object containing suggested items related to the search |
| `relatedSearches` | array | List of strings for alternative search queries |
| `searchMetadata` | object | Metadata including total results found and search parameters |
| `sponsoredProducts` | array | List of items marked as sponsored or promoted |

### Field Descriptions

- **breadcrumbs** (array): Contains a list of object items representing the breadcrumb trail.
- **pagination** (object): Contains nested data such as `hasNextPage` and `totalPages`.
- **products** (array): Contains a list of object items, each with `productId`, `name`, `price`, and `images`.
- **recommendations** (object): Contains nested data for upsell or cross-sell items.
- **relatedSearches** (array): Contains a list of items showing what other users searched for.
- **searchMetadata** (object): Contains nested data about the execution of the search query.
- **sponsoredProducts** (array): Contains a list of items that are paid advertisements.

**Field Details:**
The `products` array contains highly detailed objects. For example, the `priceRange` field includes `minPrice` and `maxPrice` as numbers, and `aggregateRating` includes `ratingValue` (float) and `reviewCount` (integer).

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

This scraper uses a static extraction approach optimized for performance:
- **Navigation**: It uses **Axios** to send HTTP GET requests to Worldmarket search URLs. To bypass basic blocks, it routes these requests through the **ScrapeOps Proxy**.
- **Extraction**: Once the HTML is retrieved, **Cheerio** loads the document object model (DOM). The scraper then uses specific CSS selectors to find product containers, breadcrumbs, and pagination elements.
- **Processing**: It includes utility functions like `stripHTML` to clean text and `makeAbsoluteURL` to ensure all links (images and products) are fully qualified URLs.
- **Data Storage**: It utilizes a `DataPipeline` class that checks for duplicate items using a `Set` before appending each result as a new line in a `.jsonl` file. This ensures memory efficiency even when scraping thousands of results.

## Error Handling & Troubleshooting

- **Empty Results**: If the scraper returns no products, Worldmarket may have changed their CSS selectors. Check if the product card class names in the code match the current website.
- **403 Forbidden**: This usually indicates an IP block. Ensure your ScrapeOps API key is valid and that you are using the proxy URL correctly.
- **Timeouts**: For large search results, increase the `CONFIG.timeout` value in the script.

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

- [Playwright - Product Search](./node/playwright/product_search/README.md)
- [Puppeteer - Product Search](./node/puppeteer/product_search/README.md)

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