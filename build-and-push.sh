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

# Ensure the ECR repository exists
aws ecr describe-repositories --repository-names $(basename $REPO_URL) --region $AWS_REGION 2>/dev/null || \
  aws ecr create-repository --repository-name $(basename $REPO_URL) --region $AWS_REGION

# Login to ECR
aws ecr get-login-password --region $AWS_REGION | docker login --username AWS --password-stdin $ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com

# Ensure Docker Buildx is available and create a builder instance if needed
docker buildx inspect --bootstrap || docker buildx create --use

# Tag the Docker image with the correct repository URL
docker tag crawler-pytest:latest $REPO_URL:latest

# Build the Docker image for linux/amd64 and push it to ECR
docker buildx build --platform linux/amd64 -t $REPO_URL:latest -f Dockerfile.tests --push .

# Verify push success
if [ $? -eq 0 ]; then
  echo "Docker image has been successfully pushed to ECR: $REPO_URL:latest"
else
  echo "Docker push failed. Please check the logs for more information."
  exit 1
fi
