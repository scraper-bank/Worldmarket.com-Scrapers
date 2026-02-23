# Worldmarket Scrapers - Python

[![Python](https://img.shields.io/badge/Python-3.7+-3776AB?logo=python&logoColor=white)](https://www.python.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](../LICENSE)
[![ScrapeOps](https://img.shields.io/badge/ScrapeOps-Integrated-orange.svg)](https://scrapeops.io)

A comprehensive collection of Python-based web scrapers for Worldmarket.com, utilizing BeautifulSoup, Playwright, and Selenium to extract product, category, and search data efficiently.

Extract high-quality retail data from Worldmarket using this suite of Python scrapers. Whether you need high-speed extraction via BeautifulSoup or need to handle dynamic content with Playwright and Selenium, these tools provide robust solutions for monitoring prices, inventory, and product details across the entire Worldmarket catalog.

## 📊 What Data You Can Scrape

These Python scrapers extract data from Worldmarket.com:

*   **Product Data**: Extract detailed information from individual product pages, including SKU, price, descriptions, specifications, and image URLs.
*   **Product Category**: Scrape entire category listings to gather all products within specific departments or collections.
*   **Product Search**: Automate search queries to extract results for specific keywords, including ranking positions and basic product info.

## 📁 Scraper Structure

Each scraper type in the Worldmarket repository follows this structure:

```
{framework}/
├── product_data/
│   ├── scraper/
│   │   └── worldmarket_scraper_product_data_v1.py
│   ├── example/
│   │   └── product_data.json
│   └── README.md
├── product_search/
│   ├── scraper/
│   │   └── worldmarket_scraper_product_search_v1.py
│   ├── example/
│   │   └── product_search.json
│   └── README.md
├── product_category/
│   ├── scraper/
│   │   └── worldmarket_scraper_product_category_v1.py
│   ├── example/
│   │   └── product_category.json
│   └── README.md
├── reviews/          # Coming soon
└── sellers/          # Coming soon
```

Each scraper directory contains:
- `scraper/` - Implementation files
- `example/` - Sample JSON output files
- `README.md` - Detailed documentation for that scraper

## 🚀 Features

- **Multiple Framework Support**: BeautifulSoup, Playwright, Selenium
- **Production-Ready**: Battle-tested scrapers with error handling and retry logic
- **Anti-Bot Protection**: Optional ScrapeOps support that may help with proxy rotation and request optimization
- **Comprehensive Data Extraction**: Product data, search results, and category listings
- **JSONL Output Format**: Efficient, line-by-line JSON output for easy processing
- **Well-Documented**: Detailed READMEs for each scraper with examples and troubleshooting
- **Active Maintenance**: Regular updates to handle Worldmarket's changing HTML structure

## 📋 Requirements

- **Python**: Python 3.7 or higher
- **pip**: pip
- **ScrapeOps API Key**: Free tier available at [https://scrapeops.io/app/register/ai-scraper](https://scrapeops.io/app/register/ai-scraper)
- **Virtual Environment** (recommended): For dependency isolation

## 🎯 Quick Start

1. **Choose a framework** based on your needs (see comparison below)
2. **Navigate to the framework directory** and follow its README for setup
3. **Get your ScrapeOps API key** from [https://scrapeops.io/app/register/ai-scraper](https://scrapeops.io/app/register/ai-scraper)

For framework-specific setup and usage, see:
- [BeautifulSoup](./BeautifulSoup/README.md)
- [Playwright](./playwright/README.md)
- [Selenium](./selenium/README.md)

## 📚 Supported Frameworks

| Framework | Type | Best For | Performance | Complexity | JavaScript Support |
|-----------|------|----------|-------------|------------|-------------------|
| BeautifulSoup | HTTP Library | Speed, Static Content | Fast | Easy | No |
| Playwright | Browser | Modern Web Apps, SPAs | Medium | Medium | Yes |
| Selenium | Browser | Legacy Support, Complex Interaction | Slow | Medium | Yes |

### Framework Documentation

- **BeautifulSoup**: [README](./BeautifulSoup/README.md) | [Official Docs](https://www.crummy.com/software/BeautifulSoup/bs4/doc/)
- **Playwright**: [README](./playwright/README.md) | [Official Docs](https://playwright.dev/)
- **Selenium**: [README](./selenium/README.md) | [Official Docs](https://www.selenium.dev/documentation/)

## 🛡️ Anti-Bot Protection

All scrapers can integrate with **ScrapeOps** to help handle Worldmarket's anti-bot measures:

- **Proxy Rotation**: May help distribute requests across multiple IP addresses
- **Request Header Optimization**: May optimize headers to reduce detection
- **Rate Limiting Management**: Built-in rate limiting and retry logic

**Note**: Anti-bot measures vary by site and may change over time. CAPTCHA challenges may occur and cannot be guaranteed to be resolved automatically. Using proxies and browser automation can help reduce blocking, but effectiveness depends on the target site's specific anti-bot measures.

**Free Tier Available**: ScrapeOps offers a generous free tier perfect for testing and small-scale scraping.

Get your API key at [https://scrapeops.io/app/register/ai-scraper](https://scrapeops.io/app/register/ai-scraper)

## 📦 Output Format

All scrapers output data in **JSONL format** (one JSON object per line):

- **Efficient**: Each line is a complete JSON object
- **Streamable**: Process line-by-line without loading entire file
- **Database-Friendly**: Easy to import into databases
- **Large Dataset Support**: Handles millions of records efficiently

Example output file: `worldmarket_com_product_page_scraper_data_20260114_120000.jsonl`

## 🤔 Choosing the Right Framework

Choosing the right tool depends on your specific requirements for Worldmarket:

- **Use BeautifulSoup** if you need high-speed extraction and the data is available in the initial HTML source. It's the most resource-efficient method but cannot execute JavaScript.
- **Use Playwright** for the best balance of speed and capability when dealing with dynamic content. It is modern, supports headless mode natively, and is generally faster than Selenium for browser-based scraping.
- **Use Selenium** if you have existing Selenium infrastructure or require specific legacy browser support. It is highly capable but has higher memory overhead.
- **Performance vs. Capability**: HTTP libraries (BeautifulSoup) will always be faster than Browser automation (Playwright/Selenium). Only use browsers if the content is hidden behind JavaScript execution or complex user interactions.

## ⚠️ Common Issues & Solutions

- **Installation Problems**: Ensure you have the latest version of `pip`. For Playwright, remember to run `playwright install` to download required browser binaries.
- **Dependency Conflicts**: Always use a Python Virtual Environment (`venv` or `conda`) to avoid version mismatches between libraries.
- **Anti-bot Blocking**: If you receive 403 Forbidden errors, ensure your ScrapeOps API key is active and that you are using the Proxy SDK features.
- **Selector Changes**: Retail sites like Worldmarket update their UI frequently. If a scraper returns empty data, check the `README.md` in the specific scraper folder for updated CSS/XPath selectors.
- **Browser Automation Challenges**: Ensure you have enough RAM available when running multiple Playwright/Selenium instances, as headless browsers can be resource-intensive.

## 🔗 Alternative Implementations

This repository also provides Node.js implementations:

- [Node.js Scrapers](../node/README.md)

## 📖 Best Practices

1. **Use Virtual Environments**: Isolate dependencies per project
2. **Respect Rate Limits**: Use appropriate delays and concurrency settings
3. **Monitor ScrapeOps Usage**: Track your API usage in the ScrapeOps dashboard
4. **Handle Errors Gracefully**: Implement proper error handling and logging
5. **Validate URLs**: Ensure URLs are valid Worldmarket pages before scraping
6. **Update Selectors Regularly**: Worldmarket may change HTML structure
7. **Test Regularly**: Test scrapers regularly to catch breaking changes early
8. **Handle Missing Data**: Some products may not have all fields; handle null values appropriately
9. **Browser Management**: For browser automation, ensure proper cleanup and resource management
10. **Use JSONL Format**: Efficient for large datasets and streaming processing

## 📚 Resources & Documentation

### Framework Documentation
- **BeautifulSoup**: [https://www.crummy.com/software/BeautifulSoup/bs4/doc/](https://www.crummy.com/software/BeautifulSoup/bs4/doc/)
- **Playwright**: [https://playwright.dev/](https://playwright.dev/)
- **Selenium**: [https://www.selenium.dev/documentation/](https://www.selenium.dev/documentation/)

### External Resources
- **ScrapeOps Documentation**: [https://scrapeops.io/docs/intro/](https://scrapeops.io/docs/intro/)
- **Python Documentation**: https://docs.python.org/3/

### Project Resources
- **Root README**: [../README.md](../README.md) - Overview of all implementations
- **Framework READMEs**: See individual framework directories for specific guides
- **Scraper READMEs**: See individual scraper directories for detailed documentation

## ⚖️ License

This scraper is provided as-is for educational and commercial use. Please ensure compliance with Worldmarket's Terms of Service and robots.txt when using these scrapers.

See [LICENSE](../LICENSE) for full license details.

## ⚠️ Disclaimer

This software is provided for educational and commercial purposes. Users are responsible for ensuring their use complies with:

- Worldmarket's Terms of Service
- Worldmarket's robots.txt
- Applicable laws and regulations
- Rate limiting and respectful scraping practices

The authors and contributors are not responsible for any misuse of this software.