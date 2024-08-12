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
#       name = "cloudfrontworkspace"
#     }
#   }
# }

provider "aws" {
  region = "us-east-1"
}