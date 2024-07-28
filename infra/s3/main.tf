# terraform {
#   required_providers {
#     aws = {
#       source  = "hashicorp/aws"
#       version = "5.4.0"
#     }
#   }

#   cloud {
#     organization = "multionorg"

#     workspaces {
#       name = "s3workspace"
#     }
#   }
# }

provider "aws" {
  region = "us-east-2"
}