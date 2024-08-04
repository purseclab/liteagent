# Define your item pipelines here
#
# Don't forget to add your pipeline to the ITEM_PIPELINES setting
# See: https://docs.scrapy.org/en/latest/topics/item-pipeline.html

import os
from scrapy.pipelines.images import ImagesPipeline
from scrapy.pipelines.files import FilesPipeline
from scrapy import Request

# useful for handling different item types with a single interface
from itemadapter import ItemAdapter


class MyprojectPipeline:
    def process_item(self, item, spider):
        return item
class MyImagesPipeline(ImagesPipeline):
    def get_media_requests(self, item, info):
        for image_url in item.get('image_urls', []):
            yield Request(image_url)

    def file_path(self, request, response=None, info=None, *, item=None):
        return os.path.basename(request.url)

class MyFilesPipeline(FilesPipeline):
    def get_media_requests(self, item, info):
        for file_url in item.get('file_urls', []):
            yield Request(file_url)

    def file_path(self, request, response=None, info=None, *, item=None):
        if 'file_name' in item:
            return f"{item['path']}{item['file_name']}"
        return os.path.basename(request.url)
