# main.tf

provider "aws" {
  region = var.aws_region
}

variable "aws_region" {
  default = "us-east-1"
}

variable "repository_name" {
  default = "crawler-pytest-repository"
}

resource "aws_ecr_repository" "my_repository" {
  name = var.repository_name
}

# IAM Role to allow pushing to ECR
data "aws_caller_identity" "current" {}

resource "aws_iam_role" "ecr_push_role" {
  name = "ecr-push-role"

  assume_role_policy = <<EOF
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": {
        "AWS": "arn:aws:iam::${data.aws_caller_identity.current.account_id}:root"
      },
      "Action": "sts:AssumeRole"
    }
  ]
}
EOF
}

resource "aws_iam_role_policy_attachment" "ecr_full_access" {
  role       = aws_iam_role.ecr_push_role.name
  policy_arn = "arn:aws:iam::aws:policy/AmazonEC2ContainerRegistryFullAccess"
}

output "repository_url" {
  value = aws_ecr_repository.my_repository.repository_url
}
