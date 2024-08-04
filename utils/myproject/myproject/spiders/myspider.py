import scrapy
from scrapy.http import Request
from urllib.parse import urlparse

class MySpider(scrapy.Spider):
    name = 'myspider'
    allowed_domains = ['example.com']  # replace with the target domain
    start_urls = ['http://www.example.com/']  # replace with the target URL

    custom_settings = {
        'ITEM_PIPELINES': {
            'myproject.pipelines.MyImagesPipeline': 1,
            'myproject.pipelines.MyFilesPipeline': 2,
        },
        'IMAGES_STORE': '.',
        'FILES_STORE': '.'
    }

    def parse(self, response):
        parsed_uri = urlparse(response.url)
        base_domain = parsed_uri.netloc
        # Remove 'www.' if it exists
        if base_domain.startswith('www.'):
            base_domain = base_domain[4:]

        # Extract image URLs
        image_urls = response.css('img::attr(src)').getall()
        for image_url in image_urls:
            yield {
                'image_urls': [response.urljoin(image_url)],
                'base_domain': base_domain
            }

        # Extract JavaScript URLs
        js_urls = response.css('script::attr(src)').getall()
        for js_url in js_urls:
            yield {
                'file_urls': [response.urljoin(js_url)],
                'base_domain': base_domain
            }

        # Save the main HTML page
        yield {
            'file_urls': [response.url],
            'file_name': 'index.html',
            'base_domain': base_domain,
            'path': ''
        }
