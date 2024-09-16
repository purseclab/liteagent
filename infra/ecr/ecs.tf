resource "aws_ecs_cluster" "ecs_cluster" {
  name = "daily-scheduled-cluster"
}

resource "aws_iam_role" "ecs_task_execution_role" {
  name = "ecsTaskExecutionRole"

  assume_role_policy = jsonencode({
    Version = "2012-10-17",
    Statement = [
      {
        Action = "sts:AssumeRole",
        Effect = "Allow",
        Principal = {
          Service = "ecs-tasks.amazonaws.com"
        }
      }
    ]
  })

  managed_policy_arns = [
    "arn:aws:iam::aws:policy/service-role/AmazonECSTaskExecutionRolePolicy"
  ]
}

resource "aws_ecs_task_definition" "crawler_task" {
  family                   = "crawler-pytest-task"
  network_mode             = "awsvpc"
  requires_compatibilities = ["FARGATE"]
  cpu                      = "256"       # 0.25 vCPU
  memory                   = "512"       # 512MB RAM

  execution_role_arn = aws_iam_role.ecs_task_execution_role.arn

  container_definitions = jsonencode([
    {
      name      = "crawler-container",
      image     = aws_ecr_repository.stabilization_repository.repository_url,
      cpu       = 256,
      memory    = 512,
      essential = true,
      logConfiguration = {
        logDriver = "awslogs",
        options = {
          "awslogs-group"         = "/ecs/crawler-pytest-task",
          "awslogs-region"        = "us-east-1",
          "awslogs-stream-prefix" = "ecs"
        }
      }
    }
  ])
}

resource "aws_ecs_task_definition" "vlm_task" {
  family                   = "vlm-pytest-task"
  network_mode             = "awsvpc"
  requires_compatibilities = ["FARGATE"]
  cpu                      = "256"       # 0.25 vCPU
  memory                   = "512"       # 512MB RAM

  execution_role_arn = aws_iam_role.ecs_task_execution_role.arn

  container_definitions = jsonencode([
    {
      name      = "vlm-container",
      image     = aws_ecr_repository.vlm_repository.repository_url,
      cpu       = 256,
      memory    = 512,
      essential = true,
      logConfiguration = {
        logDriver = "awslogs",
        options = {
          "awslogs-group"         = "/ecs/vlm-pytest-task",
          "awslogs-region"        = "us-east-1",
          "awslogs-stream-prefix" = "ecs"
        }
      }
    }
  ])
}

resource "aws_cloudwatch_log_group" "crawler_log_group" {
  name              = "/ecs/crawler-pytest-task"
  retention_in_days = 7
}

resource "aws_cloudwatch_log_group" "vlm_log_group" {
  name              = "/ecs/vlm-pytest-task"
  retention_in_days = 7
}
