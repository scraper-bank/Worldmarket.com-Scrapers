# Worldmarket Product Data Scraper - BeautifulSoup (Python)

This Python-based scraper efficiently extracts comprehensive product information from Worldmarket using BeautifulSoup. It is designed to navigate product pages, handle data extraction for pricing, reviews, and specifications, and integrate seamlessly with ScrapeOps for enhanced reliability and anti-bot bypass.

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

- **Product Identity**: Name (string), Product ID (string), Brand (string), and Category (string)
- **Pricing**: Current Price (number), Pre-Discount Price (number/null), and Currency (string)
- **Availability**: Stock status (string)
- **Media**: Product Images (array of objects with URLs and alt text) and Videos (array)
- **Ratings & Reviews**: Aggregate Rating (object with value and count) and individual Review details (array containing author, content, date, and rating)
- **Product Details**: Description (string), Key Features (array of strings), and Specifications (array)
- **Identifiers**: Serial Numbers including SKUs (array of objects)
- **Seller Info**: Seller name and URL (object)
- **Metadata**: Source URL (string)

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
cd python/beautifulsoup/product_data
```

2. Edit the URLs in `scraper/worldmarket_scraper_product_data_v1.py`:

```python
# In worldmarket_scraper_product_data_v1.py
url = "https://www.worldmarket.com/p/coupe-white-porcelain-dinnerware-collection-SET1305.html"
```

3. Run the scraper:

```bash
python worldmarket_scraper_product_data_v1.py
```

The scraper will generate a timestamped JSONL file (e.g., `Worldmarket_com_product_data_page_scraper_data_20260114_120000.jsonl`) containing all extracted data.

### Example Output

See `example-data/product_data.json` for a sample of the extracted data structure.

## Supported URLs

The scraper supports the following URL patterns:

- `https://www.worldmarket.com`
- `https://www.worldmarket.com/`
- `https://proxy.scrapeops.io/v1/?`
- `https://www.worldmarket.com/p/coupe-white-porcelain-dinnerware-collection-SET1305.html`

Example URL: `https://proxy.scrapeops.io/v1/?`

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
| `aggregateRating` | object | Object containing nested fields |
| `availability` | string | String value |
| `brand` | string | String value |
| `category` | string | String value |
| `currency` | string | String value |
| `description` | string | String value |
| `features` | array | Array of strings |
| `images` | array | Array of objects |
| `name` | string | String value |
| `preDiscountPrice` | null | null value |
| `price` | number | Numeric value |
| `productId` | string | String value |
| `reviews` | array | Array of objects |
| `seller` | object | Object containing nested fields |
| `serialNumbers` | array | Array of objects |
| `specifications` | array | Array |
| `url` | string | String value |
| `videos` | array | Array |

### Field Descriptions

- **aggregateRating** (object): Contains nested data (bestRating, ratingValue, reviewCount, worstRating)
- **availability** (string): Current stock status (e.g., "out_of_stock" or "in_stock")
- **brand** (string): The brand of the product (e.g., World Market)
- **category** (string): The breadcrumb or category path
- **currency** (string): Currency code (e.g., USD)
- **description** (string): Full text description of the product
- **features** (array): Contains a list of string items highlighting product perks
- **images** (array): Contains a list of object items with 'url' and 'alt_text'
- **name** (string): The full name of the product
- **preDiscountPrice** (null): Original price before discounts (if available)
- **price** (number): Current selling price as a numeric value
- **productId** (string): Unique identifier for the product
- **reviews** (array): Contains a list of object items (author, content, date, rating, title)
- **seller** (object): Contains nested data about the merchant
- **serialNumbers** (array): Contains a list of object items (type and value)
- **specifications** (array): Technical specs or dimensions
- **url** (string): The direct link to the product page
- **videos** (array): List of video URLs or objects if present

### Field Details
- **reviews**: Individual ratings are often scaled (e.g., 555 representing a 5-star rating in some internal formats).
- **serialNumbers**: Typically includes SKU and other internal identifiers.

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

This scraper uses **Python** and **BeautifulSoup** for a high-performance, lightweight extraction process.
1. **Request Handling**: It sends HTTP requests via the `requests` library, routing through ScrapeOps Proxy to bypass basic IP blocks and manage headers.
2. **Parsing**: Once the HTML content is fetched, BeautifulSoup parses the DOM. The scraper targets specific CSS selectors and regex patterns to find product metadata, prices, and JSON-LD scripts embedded in the page.
3. **Data Structuring**: Extracted data is mapped to a `ScrapedData` dataclass, ensuring a consistent schema and type safety.
4. **Concurrency**: It utilizes `ThreadPoolExecutor` to process multiple product URLs simultaneously, significantly increasing throughput.
5. **Data Pipeline**: A built-in pipeline checks for duplicates based on `productId` and saves results incrementally into a JSONL file to prevent data loss.

## Error Handling & Troubleshooting

- **Connection Errors**: Usually caused by aggressive blocking. Ensure your ScrapeOps API key is active.
- **Empty Fields**: Worldmarket might change CSS classes. Check the `logging` output to see which selectors are failing.
- **Rate Limiting**: If you receive 429 errors, increase the retry delay or lower the `max_workers` in the ThreadPoolExecutor.
- **Parsing Failures**: Some pages may use different templates. The scraper uses `try-except` blocks to ensure one failing field doesn't crash the entire script.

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

This repository provides multiple implementations for scraping Worldmarket Product Data pages:

### Python Implementations

- [Playwright - Product Data](./python/playwright/product_data/README.md)
- [Selenium - Product Data](./python/selenium/product_data/README.md)

### Node.js Implementations

- [Cheerio - Product Data](./node/cheerio-axios/product_data/README.md)
- [Playwright - Product Data](./node/playwright/product_data/README.md)
- [Puppeteer - Product Data](./node/puppeteer/product_data/README.md)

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
- **Example Output**: See `example-data/product_data.json` for sample data structure
- **Scraper Code**: See `scraper/worldmarket_scraper_product_data_v1.py` for implementation details

## License

This scraper is provided as-is for educational and commercial use. Please ensure compliance with Worldmarket's Terms of Service and robots.txt when using this scraper.