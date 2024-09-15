resource "aws_ecr_repository" "stabilization_repository" {
  name = var.repository_name
}

# Output for crawler-pytest repository URL
output "repository_url" {
  value = aws_ecr_repository.stabilization_repository.repository_url
}

# Second ECR repository for vlm-pytest
resource "aws_ecr_repository" "vlm_repository" {
  name = var.vlm_repository_name
}

# Output for vlm-pytest repository URL
output "vlm_repository_url" {
  value = aws_ecr_repository.vlm_repository.repository_url
}
