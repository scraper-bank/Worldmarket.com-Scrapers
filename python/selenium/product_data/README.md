# Worldmarket Product Data Scraper - Selenium (Python)

This professional Python scraper specializes in extracting comprehensive product details from Worldmarket. Using the Selenium framework and integration with ScrapeOps, it efficiently captures product specifications, pricing, availability, and customer reviews while navigating modern web protections.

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
- **Pricing**: Current price and pre-discount (original) price in USD
- **Availability**: Real-time stock status
- **Media**: Product image URLs (with alt text) and video links
- **Description & Features**: Full product descriptions and bulleted feature lists
- **Ratings & Reviews**: Aggregate rating (value, count, best/worst) and detailed individual review lists (author, content, date, rating, title)
- **Technical Specs**: Serial numbers and detailed specification attributes
- **Seller Info**: Merchant details and store URLs

## Quick Start

### Prerequisites

- Python 3.7 or higher
- pip package manager (for Python) or npm (for Node.js)

### Installation

1. Install required dependencies:

```bash
pip install selenium beautifulsoup4 selenium-wire undetected-chromedriver
```

2. Get your ScrapeOps API key from [https://scrapeops.io/app/register/ai-scraper](https://scrapeops.io/app/register/ai-scraper)

3. Update the API key in the scraper:

```python
API_KEY = "YOUR-API-KEY"
```

### Running the Scraper

1. Navigate to the scraper directory:

```bash
cd python/selenium/product_data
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

- `https://www.worldmarket.com/p/*.html` (Individual product pages)
- `https://www.worldmarket.com` (Base domain for navigation)
- Examples: `https://www.worldmarket.com/p/coupe-white-porcelain-dinnerware-collection-SET1305.html`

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
| `aggregateRating` | object | Object containing ratingValue, reviewCount, bestRating, and worstRating |
| `availability` | string | Current stock status (e.g., "in_stock", "out_of_stock") |
| `brand` | string | The manufacturer or brand name |
| `category` | string | Breadcrumb or category classification |
| `currency` | string | Three-letter currency code (e.g., USD) |
| `description` | string | Full text product description |
| `features` | array | List of product highlights or features |
| `images` | array | Array of objects containing image URLs and alt text |
| `name` | string | Full title of the product |
| `preDiscountPrice` | number/null | Original price before any sales/discounts |
| `price` | number | Current selling price |
| `productId` | string | Unique identifier/SKU for the product |
| `reviews` | array | List of user review objects (author, date, rating, content) |
| `seller` | object | Information about the merchant (World Market) |
| `serialNumbers` | array | List of identification numbers like SKU or UPC |
| `specifications` | array | Technical details and product dimensions |
| `url` | string | The source URL of the scraped product |
| `videos` | array | List of associated video assets |

### Field Descriptions

- **aggregateRating** (object): Contains nested data including the average score and total number of reviews.
- **availability** (string): Indicates if the item is currently purchasable.
- **brand** (string): World Market.
- **category** (string): The specific collection or department the product belongs to.
- **currency** (string): USD.
- **description** (string): Detailed marketing and informational text about the product.
- **features** (array): Contains a list of bullet points from the product page.
- **images** (array): Contains a list of objects with `url` and `alt_text`.
- **name** (string): The display name of the product.
- **preDiscountPrice** (null): The "strikethrough" price if a sale is active.
- **price** (number): The active numeric price.
- **productId** (string): The internal Worldmarket ID (e.g., SET1305).
- **reviews** (array): Contains a list of individual customer feedback entries.
- **seller** (object): Details about the vendor, defaulting to World Market.
- **serialNumbers** (array): Identification codes, typically including the SKU.
- **specifications** (array): Technical measurements or material info.
- **url** (string): The canonical link to the product page.
- **videos** (array): Links to hosted product videos.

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

This scraper utilizes **Selenium** with the `undetected-chromedriver` and `selenium-wire` extensions to mimic a real user session. 

1. **Initialization**: It sets up a Chrome instance that is modified to bypass standard bot detection patterns.
2. **Navigation**: The scraper loads the product URL and uses `WebDriverWait` to ensure that dynamic elements (like reviews and pricing) are fully rendered in the DOM.
3. **Extraction**: It employs a combination of Selenium's `find_element` methods and `BeautifulSoup` for efficient HTML parsing. It specifically targets structured data and metadata elements.
4. **Data Processing**: Extracted data is mapped to a `ScrapedData` dataclass, ensuring type safety and consistent structure.
5. **Concurrency**: It uses `ThreadPoolExecutor` and thread-local storage for WebDriver instances to allow multiple products to be scraped simultaneously without interference.
6. **Output**: Data is piped into a JSONL file, checking for duplicates via `productId` to ensure data cleanliness.

## Error Handling & Troubleshooting

- **Timeout Errors**: If a page fails to load, the scraper will log a `TimeoutException`. Increase the wait time in `WebDriverWait` if your connection is slow.
- **Selector Failures**: If Worldmarket updates their UI, selectors may break. Check the `logging` output to identify which fields are returning as empty.
- **Proxy Issues**: If you encounter 403 Forbidden errors, ensure your ScrapeOps API key is active and has remaining credits.
- **Memory Management**: The scraper uses thread-local storage to prevent memory leaks during long-running sessions.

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
- [Playwright - Product Data](./python/playwright/product_data/README.md)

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