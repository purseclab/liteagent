variable "bucket_name" {
  default = "multion-tf-synthetic-site-data"
}

data "aws_s3_bucket" "selected" {
  bucket = var.bucket_name
}

data "aws_s3_objects" "all" {
  bucket = data.aws_s3_bucket.selected.id
}

resource "aws_cloudfront_origin_access_identity" "origin_access_identity" {
  comment = "Access identity for ${var.bucket_name}"
}

locals {
  # Extract the top-level directories
  top_level_directories = distinct([for k in data.aws_s3_objects.all.keys : split("/", k)[0]])
}

resource "aws_cloudfront_distribution" "site_distribution" {
  for_each = { for dir in local.top_level_directories : dir => dir }

  origin {
    domain_name = "${var.bucket_name}.s3.amazonaws.com"
    origin_id   = "S3-${var.bucket_name}-${each.key}"

    origin_path = "/${each.key}"

    s3_origin_config {
      origin_access_identity = aws_cloudfront_origin_access_identity.origin_access_identity.cloudfront_access_identity_path
    }
  }

  enabled             = true
  is_ipv6_enabled     = true
  comment             = "CloudFront distribution for ${each.key}"
  default_root_object = "index.html"

  default_cache_behavior {
    allowed_methods  = ["GET", "HEAD", "OPTIONS"]
    cached_methods   = ["GET", "HEAD"]
    target_origin_id = "S3-${var.bucket_name}-${each.key}"

    forwarded_values {
      query_string = false

      cookies {
        forward = "none"
      }
    }

    viewer_protocol_policy = "redirect-to-https"
    min_ttl                = 0
    default_ttl            = 3600
    max_ttl                = 86400
  }

  restrictions {
    geo_restriction {
      restriction_type = "none"
    }
  }

  viewer_certificate {
    cloudfront_default_certificate = true
  }
}

output "cloudfront_distribution_ids" {
  value = { for d in aws_cloudfront_distribution.site_distribution : d.id => d.domain_name }
}
