# Worldmarket Product Search Scraper - Selenium (Python)

This professional-grade Python scraper specialized in extracting comprehensive search results from Worldmarket. Utilizing Selenium and undetected-chromedriver, it efficiently navigates search listing pages to capture product details, pricing, and metadata while integrating with ScrapeOps for enhanced reliability.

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

- **Breadcrumbs (array)**: Navigation path leading to the search results.
- **Pagination (object)**: Details including current page, total pages, and next/previous page URLs.
- **Product Details (array)**: 
    - Product Name (string)
    - Product ID / SKU (string)
    - Price and Pre-discount Price (number)
    - Price Range (min/max values)
    - Currency (string)
    - Availability Status and Messages
    - Brand and Category information
- **Media (array)**: Primary and additional product image URLs with alt text.
- **Ratings & Reviews**: Aggregate rating value, review count, and rating scales.
- **Badges & Promotions**: Special labels (e.g., "World Market Exclusive") and active promotional offers.
- **Search Metadata**: Information regarding the query performed and result counts.
- **Shipping Information**: Delivery and shipping eligibility details.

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
cd python/selenium/product_search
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
- `https://www.worldmarket.com/c/[CATEGORY_NAME]`
- `https://www.worldmarket.com` (General landing pages with product grids)

Example valid URL: `https://www.worldmarket.com/search?q=sofas+&search-button=&lang=en_US`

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
| `breadcrumbs` | array | Array of objects containing page navigation links |
| `pagination` | object | Object containing current page, total pages, and navigation URLs |
| `products` | array | Array of objects containing detailed product information |
| `recommendations` | object | Object containing recommended products or cross-sell data |
| `searchMetadata` | object | Object containing the search query and total result metadata |

### Field Descriptions

- **breadcrumbs** (array): Contains a list of object items representing the site hierarchy.
- **pagination** (object): Contains nested data regarding the result set's page state.
- **products** (array): Contains a list of object items, including `productId`, `name`, `price`, and `images`.
- **recommendations** (object): Contains nested data for algorithmically suggested items.
- **searchMetadata** (object): Contains nested data about the specific search execution.

### Field Details
- **Products Array**: Each item in the `products` list includes a `priceRange` object with `minPrice` and `maxPrice`, and an `aggregateRating` object containing `ratingValue` and `reviewCount`.
- **Serial Numbers**: Includes an array of identifiers, typically mapping to the `SKU` or internal `productId`.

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

- **Navigation**: The scraper uses `undetected_chromedriver` to launch a browser instance that mimics human behavior, effectively bypassing basic bot detection.
- **Extraction**: It employs Selenium's `WebDriverWait` to ensure the page content and JavaScript-driven product grids are fully loaded before interaction.
- **Data Processing**: Using `BeautifulSoup` inside the Selenium loop, it parses the DOM to extract structured data. This hybrid approach combines the reliability of Selenium for rendering with the speed of BeautifulSoup for parsing.
- **Pipeline**: Extracted data is passed through a `DataPipeline` that checks for duplicates based on `productId` before appending the record to a JSONL file.
- **Concurrency**: It utilizes `ThreadPoolExecutor` to manage multiple browser instances for increased throughput when scraping multiple search queries.

## Error Handling & Troubleshooting

- **Timeouts**: If the page fails to load within the specified limit, a `TimeoutException` is caught, and the scraper will attempt a retry.
- **Stale Elements**: The implementation handles `StaleElementReferenceException` by re-locating elements if the DOM updates during extraction.
- **Proxy Issues**: If the ScrapeOps proxy returns a connection error, the scraper logs the event and utilizes its internal retry logic.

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
- [Playwright - Product Search](./python/playwright/product_search/README.md)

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