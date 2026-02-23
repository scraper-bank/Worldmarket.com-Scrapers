# Worldmarket Product Category Scraper - Cheerio (Node.js)

This efficient Node.js scraper is designed to extract comprehensive category and product listing data from Worldmarket. Utilizing the power of Axios for HTTP requests and Cheerio for lightning-fast HTML parsing, it captures product details, pagination, and metadata. The implementation is optimized for performance and includes integrated support for ScrapeOps to navigate anti-bot systems effectively.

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

- **appliedFilters (array)**: List of currently active category filters and refinements.
- **bannerImage**: URL or data for the category header visual (if present).
- **breadcrumbs (array)**: Navigation path including names and URLs (e.g., Home > Outdoor).
- **categoryId (string)**: Unique internal identifier for the category.
- **categoryName (string)**: The display name of the category.
- **categoryUrl (string)**: The canonical URL of the category page.
- **description (string)**: SEO description and category marketing text.
- **jsonLD (object)**: Structured data for SEO including CollectionPage and ItemList details.
- **pagination (object)**: Details on current page, total pages, and next/previous links.
- **products (array)**: Detailed list of products including names, prices, and direct links.
- **subcategories (array)**: List of related or nested sub-categories within the current view.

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
cd node/cheerio-axios/product_category
```

2. Edit the URLs in `scraper/worldmarket_scraper_product_category_v1.js`:

```javascript
// In worldmarket_scraper_product_category_v1.js
const url = "https://www.worldmarket.com/c/outdoor/outdoor-furniture-collections-1/";
```

3. Run the scraper:

```bash
node worldmarket_scraper_product_category_v1.js
```

The scraper will generate a timestamped JSONL file (e.g., `Worldmarket_com_product_category_page_scraper_data_20260114_120000.jsonl`) containing all extracted data.

### Example Output

See `example-data/product_category.json` for a sample of the extracted data structure.

## Supported URLs

The scraper supports the following URL patterns:

- `https://www.worldmarket.com/c/*` (Category pages)
- `https://www.worldmarket.com/category/*`
- `https://www.worldmarket.com/c/outdoor/outdoor-furniture-collections-1/`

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
| `appliedFilters` | array | Array of objects containing active filter names and values |
| `bannerImage` | null | URL string of the category banner, if available |
| `breadcrumbs` | array | Array of objects with `name` and `url` keys |
| `categoryId` | string | The unique ID of the category (e.g., "116817") |
| `categoryName` | string | The human-readable name of the category |
| `categoryUrl` | string | The full URL of the category page |
| `description` | string | The meta description or header text for the category |
| `jsonLD` | object | Nested Schema.org structured data |
| `pagination` | object | Contains `currentPage`, `totalPages`, and navigation links |
| `products` | array | List of product objects found on the page |
| `subcategories` | array | List of child categories available for further filtering |

### Field Descriptions

- **appliedFilters** (array): Contains a list of object items representing the user's current selection.
- **bannerImage** (null): Usually null unless a specific promotional hero image is detected.
- **breadcrumbs** (array): Navigation links showing the hierarchy from Home to the current page.
- **categoryId** (string): 116817
- **categoryName** (string): Outdoor Furniture Collections & Sets
- **categoryUrl** (string): https://www.worldmarket.com/c/outdoor/outdoor-furniture-collections-1/
- **description** (string): Marketing text designed for SEO and user information.
- **jsonLD** (object): Contains nested data such as `@context`, `@type`, and `mainEntity`.
- **pagination** (object): Contains nested data regarding the result set size and page numbers.
- **products** (array): Contains a list of object items including product name, price, and URL.
- **subcategories** (array): Contains a list of object items for deeper navigation.

### Field Details
- **jsonLD**: This object follows the Schema.org standard for `CollectionPage`, which is highly useful for structured data analysis.
- **products**: Each item in this array includes a `position` field, which indicates the order the product appeared on the page.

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

The scraper follows a structured workflow to extract data:
1. **Request Initiation**: It uses `axios` to send GET requests to Worldmarket. To bypass basic blocks, it routes these requests through the ScrapeOps Proxy API.
2. **HTML Parsing**: Once the HTML is retrieved, `cheerio` loads the document, allowing for jQuery-like selection of elements.
3. **Extraction Logic**: 
    - It identifies the `categoryId` and `categoryName` from meta tags and headers.
    - It iterates through product grid containers to extract individual product details.
    - It parses `script` tags containing `application/ld+json` to get high-quality structured data.
4. **Data Normalization**: Relative URLs are converted to absolute URLs using the `makeAbsoluteURL` utility function.
5. **Data Persistence**: Extracted items are passed through a `DataPipeline` which checks for duplicates and saves the data line-by-line into a `.jsonl` file.

## Error Handling & Troubleshooting

- **Empty Results**: If the scraper returns no products, Worldmarket might be serving a different HTML structure or blocking the request. Check if the selectors in the code match the current website layout.
- **Rate Limiting**: If you receive 429 errors, increase the `maxRetries` in the `CONFIG` object or reduce `maxConcurrency`.
- **Network Timeouts**: The `timeout` is set to 30000ms. If the site is slow, you may need to increase this value in the `CONFIG` section.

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

This repository provides multiple implementations for scraping Worldmarket Product Category pages:

### Python Implementations

- [BeautifulSoup - Product Category](./python/BeautifulSoup/product_category/README.md)
- [Playwright - Product Category](./python/playwright/product_category/README.md)
- [Selenium - Product Category](./python/selenium/product_category/README.md)

### Node.js Implementations

- [Playwright - Product Category](./node/playwright/product_category/README.md)
- [Puppeteer - Product Category](./node/puppeteer/product_category/README.md)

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
- **Example Output**: See `example-data/product_category.json` for sample data structure
- **Scraper Code**: See `scraper/worldmarket_scraper_product_category_v1.js` for implementation details

## License

This scraper is provided as-is for educational and commercial use. Please ensure compliance with Worldmarket's Terms of Service and robots.txt when using this scraper.