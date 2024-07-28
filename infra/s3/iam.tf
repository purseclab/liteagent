variable "iam_user_name" {
  description = "The name of the IAM user to attach the policy to"
  default     = "nonterra"
}

data "aws_iam_user" "user" {
  user_name = var.iam_user_name
}

data "aws_caller_identity" "current" {}

resource "aws_iam_policy" "s3_cloudfront_policy" {
  name        = "S3CloudFrontPolicy"
  description = "Policy to allow S3 and CloudFront operations"
  
  policy = jsonencode({
    Version = "2012-10-17",
    Statement = [
      {
        Effect = "Allow",
        Action = [
          "s3:ListBucket",
          "s3:GetBucketLocation",
          "s3:CreateBucket",
          "s3:DeleteBucket",
          "s3:PutBucketPolicy",
          "s3:GetBucketPolicy",
          "s3:PutObject",
          "s3:GetObject",
          "s3:DeleteObject",
          "s3:PutBucketWebsite",
          "s3:GetBucketWebsite",
          "s3:DeleteBucketWebsite",
          "cloudfront:CreateDistribution",
          "cloudfront:UpdateDistribution",
          "cloudfront:GetDistribution",
          "cloudfront:DeleteDistribution",
          "cloudfront:CreateOriginAccessIdentity",
          "cloudfront:GetOriginAccessIdentity",
          "cloudfront:DeleteOriginAccessIdentity"
        ],
        Resource = [
          "arn:aws:s3:::multion-tf-synthetic-site-data",
          "arn:aws:s3:::multion-tf-synthetic-site-data/*",
          "arn:aws:cloudfront::${data.aws_caller_identity.current.account_id}:distribution/*",
          "arn:aws:cloudfront::${data.aws_caller_identity.current.account_id}:origin-access-identity/*"
        ]
      }
    ]
  })
}

resource "aws_iam_user_policy_attachment" "user_policy_attachment" {
  user       = data.aws_iam_user.user.user_name
  policy_arn = aws_iam_policy.s3_cloudfront_policy.arn
}
