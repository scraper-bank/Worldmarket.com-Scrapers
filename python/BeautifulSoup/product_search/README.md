# Worldmarket Product Search Scraper - BeautifulSoup (Python)

This powerful Python scraper allows you to extract comprehensive product listing data from Worldmarket search result pages. Utilizing the BeautifulSoup library and integrated with ScrapeOps, it efficiently captures product details, pricing, ratings, and pagination metadata while navigating anti-bot challenges.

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

- **breadcrumbs**: Navigation path hierarchy (array of name/url objects)
- **pagination**: Current page, total pages, and next/previous page links
- **products**: Detailed list of items including:
    - Product Name and ID (string)
    - Price and Pre-discount Price (number)
    - Currency (string)
    - Aggregate Ratings (rating value and review count)
    - Availability Status (string)
    - Product Images and Additional Images (array of alt-text/url objects)
    - Brand and Category (string)
    - Seller Information (object)
    - Badges (e.g., "World Market Exclusive")
- **searchMetadata**: Contextual data about the search query and results count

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
cd python/beautifulsoup/product_search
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

- `https://www.worldmarket.com`
- `https://www.worldmarket.com/search?q=[QUERY]`
- `https://www.worldmarket.com/search?q=sofas+&search-button=&lang=en_US`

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
| `breadcrumbs` | array | Array of objects containing name and URL for site navigation |
| `pagination` | object | Object containing nested fields like currentPage, hasNextPage, and nextPageUrl |
| `products` | array | Array of objects representing individual product details |
| `searchMetadata` | object | Object containing nested data regarding the search session |

### Field Descriptions

- **breadcrumbs** (array): Contains a list of object items representing the path from the homepage to the current search category.
- **pagination** (object): Contains nested data regarding the current state of the search results (page numbers and navigation links).
- **products** (array): Contains a list of object items, where each item is a product found in the search results.
- **searchMetadata** (object): Contains nested data such as search query terms or result counts.

### Field Details
- **products.aggregateRating**: Includes `ratingValue` (float), `reviewCount` (int), and `bestRating`/`worstRating`.
- **products.images**: Array of objects containing `url` and `altText`.
- **products.serialNumbers**: Array containing identifiers like SKUs.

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

- **Navigation**: The scraper sends HTTP GET requests to Worldmarket search URLs. It utilizes the `requests` library to fetch the HTML content of the page.
- **Extraction**: It uses **BeautifulSoup** to parse the HTML document. It specifically looks for product containers, pagination links, and breadcrumb elements using CSS selectors or regex patterns.
- **Data Processing**: Once extracted, the data is cleaned (e.g., currency detection, URL absolute path conversion) and structured into Python `dataclasses`.
- **Storage**: The `DataPipeline` class handles the storage, checking for duplicate items before appending the result as a new line in a `.jsonl` file.
- **Concurrency**: The script uses `ThreadPoolExecutor` to handle multiple page requests simultaneously, significantly increasing scraping speed.

## Error Handling & Troubleshooting

- **Connection Issues**: If the scraper cannot connect, verify your API key and internet connection. Ensure the `proxy_url` is correctly formatted.
- **Selector Breaks**: If Worldmarket updates their website layout, the BeautifulSoup selectors may fail. Check the logs for extraction errors and update the relevant CSS selectors in the code.
- **Rate Limiting**: If you receive 429 errors, increase the delay between requests or reduce the number of threads in the `ThreadPoolExecutor`.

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

- [Playwright - Product Search](./python/playwright/product_search/README.md)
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