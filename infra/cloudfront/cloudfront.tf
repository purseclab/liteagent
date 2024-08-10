variable "bucket_name" {
  default = "multion-tf-synthetic-site-data"
}

variable "subdirectory" {
  description = "Subdirectory within the S3 bucket"
}

locals {
  top_level_directories_file = "top_level_directories.json"
  top_level_directories = jsondecode(file(local.top_level_directories_file))
}

resource "aws_cloudfront_origin_access_identity" "origin_access_identity" {
  comment = "Access identity for ${var.bucket_name}/${var.subdirectory}"
}

resource "aws_cloudfront_distribution" "site_distribution" {
  for_each = { for dir in local.top_level_directories : dir => dir }

  origin {
    domain_name = "${var.bucket_name}.s3.amazonaws.com"
    origin_id   = "S3-${var.bucket_name}-${var.subdirectory}-${each.key}"
    origin_path = "/${var.subdirectory}/${each.key}"

    s3_origin_config {
      origin_access_identity = aws_cloudfront_origin_access_identity.origin_access_identity.cloudfront_access_identity_path
    }
  }

  enabled             = true
  is_ipv6_enabled     = true
  comment             = "CloudFront distribution for ${var.subdirectory}/${each.key}"
  default_root_object = "index.html"

  default_cache_behavior {
    allowed_methods  = ["GET", "HEAD", "OPTIONS"]
    cached_methods   = ["GET", "HEAD"]
    target_origin_id = "S3-${var.bucket_name}-${var.subdirectory}-${each.key}"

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

  tags = {
    Environment = "production"
    ManagedBy   = "terraform"
  }
}

output "cloudfront_distribution_ids" {
  value = { for d in aws_cloudfront_distribution.site_distribution : d.id => d.domain_name }
}

output "top_level_directories" {
  value = local.top_level_directories
}
