import scrapy
from scrapy.http import Request
from scrapy.pipelines.images import ImagesPipeline
from scrapy.pipelines.files import FilesPipeline
from scrapy.utils.project import get_project_settings

class MySpider(scrapy.Spider):
    name = 'myspider'
    allowed_domains = ['example.com']  # replace with the target domain
    start_urls = ['http://www.example.com/']  # replace with the target URL

    custom_settings = {
        'ITEM_PIPELINES': {
            'myproject.pipelines.MyImagesPipeline': 1,
            'myproject.pipelines.MyFilesPipeline': 2,
        },
        'IMAGES_STORE': 'imgs',
        'FILES_STORE': 'js'
    }

    def parse(self, response):
        # Extract image URLs
        image_urls = response.css('img::attr(src)').getall()
        for image_url in image_urls:
            yield {'image_urls': [response.urljoin(image_url)]}

        # Extract JavaScript URLs
        js_urls = response.css('script::attr(src)').getall()
        for js_url in js_urls:
            yield {'file_urls': [response.urljoin(js_url)]}

        # Save the main HTML page
        yield {
            'file_urls': [response.url],
            'file_name': 'index.html',
            'path': ''
        }

class MyImagesPipeline(ImagesPipeline):
    def file_path(self, request, response=None, info=None, *, item=None):
        return request.url.split("/")[-1]

class MyFilesPipeline(FilesPipeline):
    def file_path(self, request, response=None, info=None, *, item=None):
        if 'file_name' in item:
            return f"{item['path']}{item['file_name']}"
        return request.url.split("/")[-1]
