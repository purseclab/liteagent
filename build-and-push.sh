#!/bin/bash

terraform init
terraform apply -auto-approve

REPO_URL=$(terraform output -raw repository_url)

AWS_REGION="us-east-1"

ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)

aws ecr describe-repositories --repository-names $(basename $REPO_URL) --region $AWS_REGION 2>/dev/null || \
  aws ecr create-repository --repository-name $(basename $REPO_URL) --region $AWS_REGION

aws ecr get-login-password --region $AWS_REGION | docker login --username AWS --password-stdin $ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com

docker buildx inspect --bootstrap || docker buildx create --use

docker tag crawler-pytest:latest $REPO_URL:latest

docker buildx build --platform linux/amd64 -t $REPO_URL:latest -f Dockerfile.tests --push .

if [ $? -eq 0 ]; then
  echo "Docker image has been successfully pushed to ECR: $REPO_URL:latest"
else
  echo "Docker push failed. Please check the logs for more information."
  exit 1
fi
