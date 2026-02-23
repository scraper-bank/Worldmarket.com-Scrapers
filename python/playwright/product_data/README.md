# Worldmarket Product Data Scraper - Playwright (Python)

This open-source Python scraper uses Playwright to efficiently extract comprehensive product information from Worldmarket. Designed for scalability, it handles dynamic content and JavaScript rendering to capture detailed product specifications, pricing, and media, while integrating with ScrapeOps for robust proxy management and anti-bot circumvention.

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

- **Product Identity**: Name, Brand, Product ID (SKU), and Category
- **Pricing & Availability**: Current Price (number), Pre-discount Price, Currency (USD), and Stock Status
- **Rich Media**: Images (array of objects with URLs and alt text) and Videos (array)
- **Product Details**: Full Description, Features list, and Specifications
- **Ratings & Reviews**: Aggregate Rating (value, count, best/worst) and individual Review data
- **Metadata**: Product URL and Serial Numbers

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
cd python/playwright/product_data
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

- `https://www.worldmarket.com/p/[product-name]-[id].html`
- `https://www.worldmarket.com/product/[id].do` (Legacy patterns)
- Example: `https://www.worldmarket.com/p/coupe-white-porcelain-dinnerware-collection-SET1305.html`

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

- **aggregateRating** (object): Contains nested data including `ratingValue` and `reviewCount`.
- **availability** (string): Current stock status (e.g., "in_stock", "out_of_stock").
- **brand** (string): The manufacturer or brand name (e.g., "World Market").
- **category** (string): The breadcrumb or category path for the product.
- **currency** (string): The ISO currency code (e.g., "USD").
- **description** (string): Long-form text description of the product.
- **features** (array): Contains a list of string items highlighting key product benefits.
- **images** (array): Contains a list of object items with `url` and `altText`.
- **name** (string): The full title of the product.
- **preDiscountPrice** (null): The original price before any sales or discounts.
- **price** (number): The current selling price.
- **productId** (string): The unique identifier for the product (e.g., "SET1305").
- **reviews** (array): Contains a list of individual customer review objects.
- **seller** (object): Details about the merchant selling the product.
- **serialNumbers** (array): List of GTIN, MPN, or other identifiers.
- **specifications** (array): Technical details and dimensions.
- **url** (string): The direct link to the product page.
- **videos** (array): Links to product demonstration videos if available.

### Field Details
- **Images**: Each object in the array includes a high-resolution URL and descriptive alt text.
- **Aggregate Rating**: Includes `bestRating` (usually 5) and `worstRating` (usually 1) for context.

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

This scraper uses **Playwright** for browser automation and **BeautifulSoup** for data extraction. 
1. **Navigation**: It launches a headless Chromium instance and utilizes `playwright-stealth` to reduce detection.
2. **Proxying**: Requests are routed through the ScrapeOps Residential Proxy network using the provided credentials.
3. **Extraction**: Once the page loads, the scraper extracts data from the HTML, targeting specific CSS selectors and JSON-LD metadata for items like price and ratings.
4. **Processing**: Extracted data is validated against a `ScrapedData` dataclass to ensure consistency.
5. **Persistence**: The `DataPipeline` class checks for duplicates (based on `productId`) and saves each item as a new line in a `.jsonl` file.

## Error Handling & Troubleshooting

- **Proxy Issues**: If you receive 403 or 401 errors, verify your ScrapeOps API key is correct and active.
- **Selector Changes**: If fields return empty, Worldmarket may have updated their HTML structure. Update the selectors in the BeautifulSoup parsing section.
- **Timeouts**: For slow-loading pages, increase the `timeout` parameter in the Playwright `goto` function.
- **Duplicates**: The scraper uses a set of `items_seen` to prevent writing the same product twice in a single run.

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

- [BeautifulSoup - Product Data](./python/BeautifulSoup/product_data/README.md)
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