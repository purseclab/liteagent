#!/bin/bash

if [ -f .env ]; then
  export $(cat .env | grep -v '^#' | xargs)
else
  echo ".env file not found"
  exit 1
fi

# Initialize and apply Terraform
terraform init
terraform apply -auto-approve

# Fetch repository URLs
REPO_URL=$(terraform output -raw repository_url)

AWS_REGION="us-east-1"

# Get AWS account ID
ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)

# Create ECR repositories if they don't exist
aws ecr describe-repositories --repository-names $(basename $REPO_URL) --region $AWS_REGION 2>/dev/null || \
  aws ecr create-repository --repository-name $(basename $REPO_URL) --region $AWS_REGION

# Login to ECR
aws ecr get-login-password --region $AWS_REGION | docker login --username AWS --password-stdin $ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com

# Ensure docker buildx is set up
docker buildx inspect --bootstrap || docker buildx create --use

# Check if the required environment variables for tokens are set
if [ -z "$ARTIFACTS_GIT_TOKEN" ]; then
  echo "Error: ARTIFACTS_GIT_TOKEN is not set. Please export it as an environment variable."
  exit 1
fi

# Build and push the crawler image
docker tag crawler-pytest:latest $REPO_URL:latest
docker buildx build \
  --platform linux/amd64 \
  -t $REPO_URL:latest \
  --build-arg CRAWLER_REPO_URL=github.com/MULTI-ON/multion-artifacts \
  --build-arg ARTIFACTS_GIT_TOKEN=$ARTIFACTS_GIT_TOKEN \
  --build-arg CRAWLER_BRANCH=main \
  --build-arg AWS_ACCESS_KEY_ID=$AWS_ACCESS_KEY_ID \
  --build-arg AWS_SECRET_ACCESS_KEY=$AWS_SECRET_ACCESS_KEY \
  --build-arg AWS_REGION=$AWS_REGION \
  -f ../../Dockerfile.tests \
  --push \
  ../../

if [ $? -eq 0 ]; then
  echo "Docker image has been successfully pushed to ECR: $REPO_URL:latest"
else
  echo "Docker push failed for crawler-pytest. Please check the logs for more information."
  exit 1
fi
