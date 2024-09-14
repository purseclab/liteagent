#!/bin/bash

# Ensure terraform has been initialized
terraform init

# Apply the terraform configuration to create ECR repository and IAM roles
terraform apply -auto-approve

# Get the repository URL from the Terraform output
REPO_URL=$(terraform output -raw repository_url)

# Define AWS region directly (as it won't be output from terraform)
AWS_REGION="us-east-1"  # Change this to the same region set in your Terraform variables

# Get AWS account ID
ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)

# Login to ECR
aws ecr get-login-password --region $AWS_REGION | docker login --username AWS --password-stdin $ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com

# Build Docker image
docker build -t crawler-pytest -f Dockerfile.tests .

# Tag the Docker image with the repository URL
docker tag crawler-pytest:latest $REPO_URL:latest

# Push Docker image to ECR
docker push $REPO_URL:latest

echo "Docker image has been pushed to ECR: $REPO_URL:latest"
