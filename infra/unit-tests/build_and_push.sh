#!/bin/bash

# Initialize and apply Terraform
terraform init
terraform apply -auto-approve

# Fetch repository URLs
REPO_URL=$(terraform output -raw repository_url)
VLM_REPO_URL=$(terraform output -raw vlm_repository_url)

AWS_REGION="us-east-1"

# Get AWS account ID
ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)

# Create ECR repositories if they don't exist
aws ecr describe-repositories --repository-names $(basename $REPO_URL) --region $AWS_REGION 2>/dev/null || \
  aws ecr create-repository --repository-name $(basename $REPO_URL) --region $AWS_REGION

aws ecr describe-repositories --repository-names $(basename $VLM_REPO_URL) --region $AWS_REGION 2>/dev/null || \
  aws ecr create-repository --repository-name $(basename $VLM_REPO_URL) --region $AWS_REGION

# Login to ECR
aws ecr get-login-password --region $AWS_REGION | docker login --username AWS --password-stdin $ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com

# Ensure docker buildx is set up
docker buildx inspect --bootstrap || docker buildx create --use

# Build and push the crawler image
docker tag crawler-pytest:latest $REPO_URL:latest
docker buildx build \
  --platform linux/amd64 \
  -t $REPO_URL:latest \
  --build-arg CRAWLER_REPO_URL=github.com/MULTI-ON/multion-artifacts \
  --build-arg ARTIFACTS_GIT_TOKEN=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 \
  --build-arg CRAWLER_BRANCH=main \
  -f ../../Dockerfile.tests \
  --push \
  ../../

if [ $? -eq 0 ]; then
  echo "Docker image has been successfully pushed to ECR: $REPO_URL:latest"
else
  echo "Docker push failed for crawler-pytest. Please check the logs for more information."
  exit 1
fi

# Build and push the VLM image
docker tag vlm-pytest:latest $VLM_REPO_URL:latest 
docker buildx build \
  --platform linux/amd64 \
  -t $VLM_REPO_URL:latest \
  --build-arg GIT_USER=devinat1 \
  --build-arg GIT_TOKEN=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 \
  --build-arg REPO_URL=github.com/MULTI-ON/multion-artifacts \
  --build-arg ARTIFACTS_GIT_TOKEN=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 \
  -t vlm-pytest \
  -f ../../Dockerfile.vlm_as_judge_tests --push ../../

if [ $? -eq 0 ]; then
  echo "Docker image has been successfully pushed to ECR: $VLM_REPO_URL:latest"
else
  echo "Docker push failed for vlm-pytest. Please check the logs for more information."
  exit 1
fi
