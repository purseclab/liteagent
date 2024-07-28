resource "aws_s3_bucket" "lambda_bucket" {
  bucket        = "multion-tf-synthetic-site-data"
  force_destroy = true
}

resource "aws_s3_bucket_website_configuration" "lambda_bucket_website" {
  bucket = aws_s3_bucket.lambda_bucket.id

  index_document {
    suffix = "index.html"
  }

  error_document {
    key = "error.html"
  }
}

resource "aws_s3_bucket_public_access_block" "lambda_bucket_public_access" {
  bucket = aws_s3_bucket.lambda_bucket.id

  block_public_acls   = true
  ignore_public_acls  = true
  block_public_policy = false
  restrict_public_buckets = false
}

resource "aws_s3_bucket_policy" "lambda_bucket_policy" {
  bucket = aws_s3_bucket.lambda_bucket.id

  policy = jsonencode({
    Version = "2012-10-17",
    Statement = [
      {
        Effect = "Allow",
        Principal = "*",
        Action = "s3:GetObject",
        Resource = "${aws_s3_bucket.lambda_bucket.arn}/*"
      }
    ]
  })
}
