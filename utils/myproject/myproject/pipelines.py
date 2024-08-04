import os
from scrapy.pipelines.images import ImagesPipeline
from scrapy.pipelines.files import FilesPipeline
from scrapy import Request

class MyImagesPipeline(ImagesPipeline):
    def get_media_requests(self, item, info):
        for image_url in item.get('image_urls', []):
            yield Request(image_url, meta={'base_domain': item['base_domain']})

    def file_path(self, request, response=None, info=None, *, item=None):
        base_domain = request.meta['base_domain']
        image_name = os.path.basename(request.url)
        return os.path.join(base_domain, 'imgs', image_name)

class MyFilesPipeline(FilesPipeline):
    def get_media_requests(self, item, info):
        for file_url in item.get('file_urls', []):
            yield Request(file_url, meta={'base_domain': item['base_domain'], 'file_name': item.get('file_name', '')})

    def file_path(self, request, response=None, info=None, *, item=None):
        base_domain = request.meta['base_domain']
        file_name = request.meta.get('file_name', '')
        if file_name:
            return os.path.join(base_domain, 'js', file_name)
        else:
            file_name = os.path.basename(request.url)
            return os.path.join(base_domain, 'js', file_name)
