# Worldmarket Product Category Scraper - Puppeteer (Node.js)

This Worldmarket Product Category scraper is a powerful Node.js tool designed to extract comprehensive product listings and category metadata from Worldmarket. Utilizing Puppeteer with stealth plugins and Cheerio for high-performance parsing, it efficiently captures product details, navigation structures, and filtering options. The scraper is optimized for reliability with integrated ScrapeOps proxy support to navigate anti-bot measures seamlessly.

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

- **appliedFilters (array)**: List of currently active filters including names and values.
- **bannerImage (string/null)**: URL of the category header or promotional banner image.
- **breadcrumbs (array)**: Navigation path leading to the current category.
- **categoryId (string)**: Unique internal identifier for the category.
- **categoryName (string)**: The display name of the category.
- **categoryUrl (string)**: The full canonical URL of the category page.
- **description (string)**: The SEO or marketing description text for the category.
- **pagination (object)**: Details on total products, current page, and total pages.
- **products (array)**: List of product objects containing names, prices, ratings, and image URLs.
- **subcategories (array)**: List of related or child categories available for further navigation.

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
cd node/puppeteer/product_category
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

- `https://www.worldmarket.com`
- `https://www.worldmarket.com/c/outdoor/outdoor-furniture-collections-1/`

Example URL: `https://www.worldmarket.com/c/furniture/living-room-furniture/`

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
| `appliedFilters` | array | Array of objects representing active refinements |
| `bannerImage` | null | URL of the category banner (if present) |
| `breadcrumbs` | array | Array of objects showing the site hierarchy |
| `categoryId` | string | Internal unique ID for the category |
| `categoryName` | string | Name of the category being scraped |
| `categoryUrl` | string | The URL of the scraped page |
| `description` | string | Text description of the category |
| `pagination` | object | Object containing page counts and totals |
| `products` | array | Array of product objects found on the page |
| `subcategories` | array | Array of nested category links |

### Field Descriptions

- **appliedFilters** (array): Contains a list of object items showing filters like "Category" or "Price Range".
- **bannerImage** (null): Usually null unless a specific promotional hero image is detected.
- **breadcrumbs** (array): List of labels and links showing the path from Home to the current category.
- **categoryId** (string): Example: "116817".
- **categoryName** (string): Example: "Outdoor Furniture Collections & Sets".
- **categoryUrl** (string): The full URL of the category.
- **description** (string): Marketing text found at the top or bottom of the page.
- **pagination** (object): Includes fields like `totalResults`, `resultsPerPage`, and `currentPage`.
- **products** (array): Contains details for each product: name, price, SKU, and image.
- **subcategories** (array): Contains labels and URLs for narrowing down the search.

### Field Details
- **products array**: Each item contains `productName` (string), `price` (number), `currency` (string), and `thumbnail` (string).
- **pagination object**: Structured as `{ totalItems: number, itemsPerPage: number, totalPages: number }`.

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

The scraper follows a hybrid approach to maximize efficiency and reliability:
1. **Navigation**: Uses **Puppeteer** to load the Worldmarket category page. Puppeteer-extra-plugin-stealth is used to mimic real user behavior and avoid basic bot detection.
2. **Proxying**: All traffic is routed through **ScrapeOps Residential Proxies** to prevent IP-based blocking.
3. **Parsing**: Once the page content is loaded, the HTML is passed to **Cheerio**. Cheerio is significantly faster than browser-based selectors for extracting data from large DOM trees.
4. **Extraction**: The script targets specific CSS selectors to pull product names, prices, IDs, and metadata. It also cleans the data (e.g., converting price strings to numbers).
5. **Data Storage**: Extracted items are processed and saved into a JSONL file immediately, ensuring data is preserved even if the process is interrupted.

## Error Handling & Troubleshooting

- **Timeout Errors**: If the page fails to load, increase the `CONFIG.timeout` value.
- **Missing Selectors**: Retail sites often update their CSS classes. If fields return null, check if Worldmarket has updated its frontend layout.
- **Proxy Authentication**: Ensure your ScrapeOps API key is active and has remaining credits.
- **Empty Results**: Check if the URL is correct or if the category has products currently in stock.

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
- [Playwright - Product Category](./node/playwright/product_category/README.md)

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