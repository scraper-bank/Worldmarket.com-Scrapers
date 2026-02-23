# Worldmarket Product Category Scraper - BeautifulSoup (Python)

This professional-grade Python scraper is designed to extract comprehensive product listing data from Worldmarket category pages using the BeautifulSoup library. It efficiently captures product details, pagination metadata, and category hierarchies, utilizing ScrapeOps to navigate potential anti-bot measures and ensure reliable data collection at scale.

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
- **bannerImage**: URL of the category header or banner image (if available).
- **breadcrumbs (array)**: Navigation path leading to the current category.
- **categoryId**: Unique internal identifier for the Worldmarket category.
- **categoryName**: The display name of the category.
- **categoryUrl**: The absolute URL of the page being scraped.
- **description**: The SEO or marketing description text for the category.
- **pagination (object)**: Metadata including current page, total pages, and total result count.
- **products (array)**: Detailed list of products including Name, Price, Image URL, Product ID, Availability, and Ratings.
- **subcategories (array)**: List of related or child categories found on the page.

## Quick Start

### Prerequisites

- Python 3.7 or higher
- pip package manager (for Python) or npm (for Node.js)

### Installation

1. Install required dependencies:

```bash
pip install -r requirements.txt
```

2. Get your ScrapeOps API key from [https://scrapeops.io/app/register/ai-scraper](https://scrapeops.io/app/register/ai-scraper)

3. Update the API key in the scraper:

```python
API_KEY = "YOUR-API-KEY"
```

### Running the Scraper

1. Navigate to the scraper directory:

```bash
cd python/beautifulsoup/product_category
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
| `appliedFilters` | array | Array of objects containing filterName and filterValue |
| `bannerImage` | null | URL string or null if no banner exists |
| `breadcrumbs` | array | Array of objects with name and url |
| `categoryId` | string | Internal ID of the category |
| `categoryName` | string | Name of the current category |
| `categoryUrl` | string | Full URL of the category |
| `description` | string | Category description text |
| `pagination` | object | Object containing currentPage, nextPageUrl, totalPages, and totalResults |
| `products` | array | Array of product objects (name, price, sku, etc.) |
| `subcategories` | array | Array of related sub-category links |

### Field Descriptions

- **appliedFilters** (array): Contains a list of object items representing the current search state.
- **bannerImage** (null): Usually null unless a specific promotional hero image is detected.
- **breadcrumbs** (array): Contains a list of object items showing the site hierarchy.
- **categoryId** (string): 116817 (Example ID).
- **categoryName** (string): Outdoor Furniture Collections & Sets.
- **categoryUrl** (string): https://www.worldmarket.com/c/outdoor/outdoor-furniture-collections-1/
- **description** (string): Text content describing the collection for SEO purposes.
- **pagination** (object): Contains nested data regarding result counts and page navigation.
- **products** (array): Contains a list of object items, each representing a single product card.
- **subcategories** (array): Contains a list of object items for deeper navigation.

### Field Details
The `products` array items contain:
- `name`: Product title (string)
- `price`: Current selling price (number)
- `preDiscountPrice`: Original price if on sale (number/null)
- `availability`: Stock status (string)
- `image`: Primary product image URL (string)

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

This scraper uses **BeautifulSoup** and **Requests** to perform static HTML parsing. It begins by sending a request through the ScrapeOps Proxy API to fetch the target category page. Once the HTML is retrieved, the `ScrapedData` dataclass is initialized. 

The script uses CSS selectors and Regular Expressions to find the product grid, extracting attributes like `productId`, `price`, and `image` from the HTML elements. It specifically looks for JSON-like metadata often embedded in the page or parses the DOM structure for product cards. The `DataPipeline` class ensures that duplicate categories or pages aren't processed twice, and finally, the results are serialized into a JSONL format for efficient storage.

## Error Handling & Troubleshooting

If the scraper fails to return data, check the following:
1. **Empty Product List**: Worldmarket may have updated their class names (e.g., `.product-tile`). Inspect the page and update the selectors in the code.
2. **403 Forbidden**: This indicates anti-bot blocking. Ensure your ScrapeOps API key is active and that you are using the proxy URL.
3. **Invalid URL**: Ensure the URL begins with `https://www.worldmarket.com/c/`.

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

- [Playwright - Product Category](./python/playwright/product_category/README.md)
- [Selenium - Product Category](./python/selenium/product_category/README.md)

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
- **Scraper Code**: See `scraper/worldmarket_scraper_product_category_v1.py` for implementation details

## License

This scraper is provided as-is for educational and commercial use. Please ensure compliance with Worldmarket's Terms of Service and robots.txt when using this scraper.