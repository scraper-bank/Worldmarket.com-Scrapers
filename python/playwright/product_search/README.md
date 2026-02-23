# Worldmarket Product Search Scraper - Playwright (Python)

This powerful Python scraper leverages the Playwright framework to efficiently extract product listing data from Worldmarket search result pages. It is designed to handle dynamic content, providing comprehensive data extraction including product details, pricing, ratings, and pagination metadata for large-scale e-commerce analysis.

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

- **breadcrumbs**: Navigation path (array of objects with name and URL)
- **pagination**: Current page, total pages, and next/previous page links (object)
- **products**: Comprehensive list of search results including:
    - Product Name and ID (string)
    - Price and Price Range (number/object)
    - Availability status and messages (string)
    - Ratings (average score and review count)
    - Images (primary and additional gallery URLs)
    - Badges and Promotions (array)
    - Category and Brand information
- **recommendations**: Suggested products or related items (object)
- **searchMetadata**: Contextual information about the search query (object)

## Quick Start

### Prerequisites

- Python 3.7 or higher
- pip package manager (for Python) or npm (for Node.js)

### Installation

1. Install required dependencies:

```bash
pip install playwright beautifulsoup4
```

2. Get your ScrapeOps API key from [https://scrapeops.io/app/register/ai-scraper](https://scrapeops.io/app/register/ai-scraper)

3. Update the API key in the scraper:

```python
API_KEY = "YOUR-API-KEY"
```

### Running the Scraper

1. Navigate to the scraper directory:

```bash
cd python/playwright/product_search
```

2. Edit the URLs in `scraper/worldmarket_scraper_product_search_v1.py`:

```python
# In worldmarket_scraper_product_search_v1.py
url = "https://www.worldmarket.com/search?q=sofas+&search-button=&lang=en_US"
```

3. Run the scraper:

```bash
python worldmarket_scraper_product_search_v1.py
```

The scraper will generate a timestamped JSONL file (e.g., `Worldmarket_com_product_search_page_scraper_data_20260114_120000.jsonl`) containing all extracted data.

### Example Output

See `example-data/product_search.json` for a sample of the extracted data structure.

## Supported URLs

The scraper supports the following URL patterns:

- `https://www.worldmarket.com/search?q=[QUERY]`
- `https://www.worldmarket.com/c/[CATEGORY]`
- `https://www.worldmarket.com` (General landing pages with product grids)

Example valid URL: `https://www.worldmarket.com/search?q=sofas+&search-button=&lang=en_US`

## Configuration

### Scraper Parameters

The scraper supports several configuration options. See the scraper code for available parameters.

### ScrapeOps Configuration

The scraper can use ScrapeOps for anti-bot protection and request optimization:

```python
# ScrapeOps proxy configuration
proxy_url = f"https://proxy.scrapeops.io/v1/?api_key={API_KEY}"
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
| `breadcrumbs` | array | Array of objects containing page navigation links |
| `pagination` | object | Object containing current page, total pages, and navigation URLs |
| `products` | array | Array of objects containing detailed product data (name, price, images, etc.) |
| `recommendations` | object | Object containing nested data for recommended items |
| `searchMetadata` | object | Object containing metadata about the search result set |

### Field Descriptions

- **breadcrumbs** (array): Contains a list of object items representing the nested category path.
- **pagination** (object): Contains nested data regarding the result set size and navigation links.
- **products** (array): Contains a list of object items, each representing a single product found in the search results.
- **recommendations** (object): Contains nested data for upsell or cross-sell products suggested by the site.
- **searchMetadata** (object): Contains nested data such as total results found and search term refinements.

### Additional Details
The `products` array contains complex objects. Each product includes an `aggregateRating` object (with `ratingValue` and `reviewCount`) and a `priceRange` object (with `minPrice` and `maxPrice`). Images are provided as arrays of objects containing absolute URLs.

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

This scraper uses **Playwright** to launch a headless browser instance, allowing it to render the JavaScript-heavy components of the Worldmarket website. 
- **Navigation**: It navigates to the specified search URL and waits for the product grid to load.
- **Extraction**: The scraper executes a custom JavaScript function inside the browser context (`page.evaluate`). This ensures that URLs are converted to absolute paths and data is extracted exactly as it appears in the DOM.
- **Data Processing**: Extracted data is structured into a `ScrapedData` dataclass. The `DataPipeline` class then checks for duplicates using a hashing mechanism before appending the record to a JSONL file.
- **Stealth**: It utilizes `playwright-stealth` to reduce the likelihood of being detected as an automated script by mimicking human browser behavior.

## Error Handling & Troubleshooting

- **Timeout Errors**: If the page fails to load within the allotted time, check your internet connection or increase the timeout in the `goto` settings.
- **Selector Failures**: If Worldmarket updates their site layout, the `page.evaluate` script may need updating. Check the browser console for specific null-pointer errors.
- **Rate Limiting**: If you receive 403 or 429 errors, ensure your ScrapeOps API key is valid and consider reducing the number of concurrent requests.

### Debugging

Enable detailed logging:

```python
# Enable debug logging
import logging
logging.basicConfig(level=logging.DEBUG)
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
- [Selenium - Product Search](./python/selenium/product_search/README.md)

### Node.js Implementations

- [Cheerio - Product Search](./node/cheerio-axios/product_search/README.md)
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
- **Scraper Code**: See `scraper/worldmarket_scraper_product_search_v1.py` for implementation details

## License

This scraper is provided as-is for educational and commercial use. Please ensure compliance with Worldmarket's Terms of Service and robots.txt when using this scraper.