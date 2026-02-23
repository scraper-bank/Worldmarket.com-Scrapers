# Worldmarket Product Category Scraper - Selenium (Python)

This professional Python scraper specializes in extracting comprehensive product listing data from Worldmarket category pages. Utilizing Selenium and the `undetected-chromedriver`, it effectively navigates dynamic content and utilizes ScrapeOps residential proxies to ensure reliable data collection of product details, pagination, and filtering metadata.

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

- **appliedFilters (array)**: List of currently active filters and refinements.
- **bannerImage (string/null)**: URL to the category header or hero image.
- **breadcrumbs (array)**: Navigation path leading to the current category.
- **categoryId (string)**: Unique internal identifier for the category.
- **categoryName (string)**: The display name of the category.
- **categoryUrl (string)**: The direct canonical URL of the category page.
- **description (string)**: SEO description and introductory text for the category.
- **pagination (object)**: Details including current page, total pages, and total result counts.
- **products (array)**: List of product objects containing IDs, names, prices, availability, and image URLs.
- **subcategories (array)**: Nested navigation links for related sub-categories.

## Quick Start

### Prerequisites

- Python 3.7 or higher
- pip package manager (for Python) or npm (for Node.js)

### Installation

1. Install required dependencies:

```bash
pip install selenium beautifulsoup4 undetected-chromedriver selenium-wire
```

2. Get your ScrapeOps API key from [https://scrapeops.io/app/register/ai-scraper](https://scrapeops.io/app/register/ai-scraper)

3. Update the API key in the scraper:

```python
API_KEY = "YOUR-API-KEY"
```

### Running the Scraper

1. Navigate to the scraper directory:

```bash
cd python/selenium/product_category
```

2. Edit the URLs in `scraper/worldmarket_scraper_product_category_v1.py`:

```python
# In worldmarket_scraper_product_category_v1.py
url = "https://www.worldmarket.com/c/outdoor/outdoor-furniture-collections-1/"
```

3. Run the scraper:

```bash
python worldmarket_scraper_product_category_v1.py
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

```python
# ScrapeOps proxy configuration
PROXY_CONFIG = {
    'proxy': {
        'http': f'http://scrapeops:{API_KEY}@residential-proxy.scrapeops.io:8181',
        'https': f'http://scrapeops:{API_KEY}@residential-proxy.scrapeops.io:8181',
        'no_proxy': 'localhost:127.0.0.1'
    }
}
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
| `bannerImage` | null | URL of the category banner, if present |
| `breadcrumbs` | array | List of parent categories with names and URLs |
| `categoryId` | string | The unique ID of the scraped category |
| `categoryName` | string | Human-readable name of the category |
| `categoryUrl` | string | The source URL of the category |
| `description` | string | Text description of the category for SEO/users |
| `pagination` | object | Nested object with currentPage, totalPages, and results count |
| `products` | array | List of product details found on the page |
| `subcategories` | array | List of related child categories |

### Field Descriptions

- **appliedFilters** (array): Contains a list of object items representing active refinements like "Category" or "Price Range".
- **bannerImage** (null): Usually null unless a specific promotional banner is detected on the category landing page.
- **breadcrumbs** (array): Hierarchical trail (e.g., Home > Outdoor > Furniture).
- **categoryId** (string): Internal numeric or alphanumeric ID used by Worldmarket.
- **categoryName** (string): Example: "Outdoor Furniture Collections & Sets".
- **categoryUrl** (string): The full URL of the category page.
- **description** (string): Marketing text found at the top or bottom of the listings.
- **pagination** (object): Tracks progress through multi-page listings.
- **products** (array): Core data including price, availability, and product ID.
- **subcategories** (array): Links to more specific categories within the current one.

### Field Details
The `products` array contains objects with the following structure:
- `productId`: String ID
- `name`: Product title
- `price`: Numeric value
- `currency`: Usually "USD"
- `availability`: "in_stock" or "out_of_stock"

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

This scraper uses **Selenium** with `undetected-chromedriver` to mimic a real user session, which is essential for sites like Worldmarket that rely on JavaScript to render product grids. 

1. **Initialization**: It sets up a WebDriver instance using `selenium-wire` to route traffic through ScrapeOps residential proxies.
2. **Navigation**: The scraper loads the category URL and waits for specific elements (like product cards) to appear using `WebDriverWait`.
3. **Extraction**: It uses a combination of Selenium's `find_elements` and `BeautifulSoup` for efficient parsing of the page source once the DOM is fully loaded.
4. **Pagination**: The script identifies the "Next" page link or calculates total pages from the pagination metadata to iterate through the entire category.
5. **Data Processing**: Extracted data is structured into a `ScrapedData` dataclass, deduplicated via a `DataPipeline`, and saved incrementally to a JSONL file.

## Error Handling & Troubleshooting

- **TimeoutErrors**: Often caused by slow proxy responses or heavy page load. Increase the `WebDriverWait` timeout in the code.
- **StaleElementReferenceException**: Occurs if the page updates while the script is extracting. The scraper uses a retry loop to handle these cases.
- **Rate Limiting**: If you receive 403 or 429 errors, ensure your ScrapeOps API key is active and consider increasing the delay between requests.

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

This repository provides multiple implementations for scraping Worldmarket Product Category pages:

### Python Implementations

- [BeautifulSoup - Product Category](./python/BeautifulSoup/product_category/README.md)
- [Playwright - Product Category](./python/playwright/product_category/README.md)

### Node.js Implementations

- [Cheerio - Product Category](./node/cheerio-axios/product_category/README.md)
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

The scraper supports concurrent requests using `ThreadPoolExecutor`. Each thread manages its own WebDriver instance via thread-local storage.

**Recommendations:**
- Start with minimal concurrency (2-3 threads) for testing.
- Gradually increase based on your ScrapeOps plan limits.
- Monitor for rate limiting or blocking.

### Output Format

Data is saved in JSONL format (one JSON object per line):
- Efficient for large datasets.
- Easy to process line-by-line.
- Can be imported into databases or data processing tools.
- Each line is a complete, valid JSON object.

### Memory Usage

The scraper processes data incrementally:
- Products are written to file immediately after extraction.
- No need to load entire dataset into memory.
- Suitable for scraping large pages.

## Best Practices

1. **Respect Rate Limits**: Use appropriate delays and concurrency settings.
2. **Monitor ScrapeOps Usage**: Track your API usage in the ScrapeOps dashboard.
3. **Handle Errors Gracefully**: Implement proper error handling and logging.
4. **Validate URLs**: Ensure URLs are valid Worldmarket pages before scraping.
5. **Update Selectors**: Worldmarket may change HTML structure; update selectors as needed.
6. **Test Regularly**: Test scrapers regularly to catch breaking changes early.

## Support & Resources

- **ScrapeOps Documentation**: [https://scrapeops.io/docs/intro/](https://scrapeops.io/docs/intro/)
- **Framework Documentation**: [Selenium Python Docs](https://selenium-python.readthedocs.io/)
- **Example Output**: See `example-data/product_category.json` for sample data structure
- **Scraper Code**: See `scraper/worldmarket_scraper_product_category_v1.py` for implementation details

## License

This scraper is provided as-is for educational and commercial use. Please ensure compliance with Worldmarket's Terms of Service and robots.txt when using this scraper.