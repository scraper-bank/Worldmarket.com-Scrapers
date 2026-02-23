# Worldmarket Product Category Scraper - Playwright (Node.js)

This professional-grade Node.js scraper leverages the Playwright framework to extract comprehensive product listing data from Worldmarket category pages. It features built-in stealth plugins and ScrapeOps proxy integration to efficiently bypass anti-bot measures while capturing product details, pagination, and metadata.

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
- **bannerImage**: URL for the category header or promotional banner image.
- **breadcrumbs (array)**: Navigation path leading to the current category.
- **categoryId**: Unique identifier for the specific Worldmarket category.
- **categoryName**: The human-readable title of the category.
- **categoryUrl**: The canonical URL of the category page.
- **description**: SEO and marketing description text for the category.
- **pagination (object)**: Includes current page, total results, results per page, and navigation links.
- **products (array)**: Detailed list of items including Name, Price, Product ID, Image URL, Rating, and Availability.
- **subcategories (array)**: List of related or nested sub-categories available for further navigation.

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
cd node/playwright/product_category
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
| `appliedFilters` | array | Array of objects containing filter names and values |
| `bannerImage` | null | URL string or null if no banner exists |
| `breadcrumbs` | array | Array of objects with name and url |
| `categoryId` | string | Unique string identifier for the category |
| `categoryName` | string | The display name of the category |
| `categoryUrl` | string | The full URL of the category page |
| `description` | string | Meta description or category intro text |
| `pagination` | object | Object containing currentPage, totalPages, and totalResults |
| `products` | array | Array of product objects (name, price, id, etc.) |
| `subcategories` | array | Array of nested category links |

### Field Descriptions

- **appliedFilters** (array): Contains a list of object items representing active UI filters.
- **bannerImage** (null): Usually null or a string URL for the top-page hero image.
- **breadcrumbs** (array): Contains a list of object items showing the site hierarchy.
- **categoryId** (string): e.g., "116817".
- **categoryName** (string): e.g., "Outdoor Furniture Collections & Sets".
- **categoryUrl** (string): The direct link to the scraped category.
- **description** (string): Descriptive text content found at the top or bottom of the page.
- **pagination** (object): Contains nested data regarding the result set size and page count.
- **products** (array): Contains a list of object items representing each product in the grid.
- **subcategories** (array): Contains a list of object items for related category links.

### Field Details
- **Products Array**: Each item in the `products` array includes `productId`, `name`, `price` (number), `currency`, `url`, and `image`.
- **Pagination**: Includes `totalResults` (integer) which is useful for verifying if all items were captured.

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

This scraper uses **Playwright** with the **Stealth Plugin** to launch a headless Chromium browser instance. It navigates to the specified Worldmarket category URL, handling any initial redirects or cookie consents. Once the page is loaded, the HTML content is passed to **Cheerio** for efficient parsing. The extraction logic identifies product grids, pagination elements, and metadata using refined CSS selectors. Extracted data is passed through a **DataPipeline** class which checks for duplicates and saves the results into a `.jsonl` file incrementally to ensure memory efficiency.

## Error Handling & Troubleshooting

- **Timeout Errors**: If the page fails to load, increase the `CONFIG.timeout` value in the script.
- **Empty Results**: Worldmarket often changes CSS classes. If `products` is empty, inspect the page and update the selectors in `extractData`.
- **Proxy Issues**: Ensure your ScrapeOps API key is active. If requests are blocked, try switching proxy types in the ScrapeOps dashboard.
- **Rate Limiting**: If you receive 403 or 429 errors, reduce the `maxConcurrency` or increase the delay between requests.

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

- [Cheerio - Product Category](./node/cheerio-axios/product_category/README.md)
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