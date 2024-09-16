resource "aws_cloudwatch_event_rule" "crawler_event" {
  name                = "crawler-daily-scheduled-task"
  schedule_expression = "cron(0 2 * * ? *)"  # Daily at 2 AM UTC
}

resource "aws_cloudwatch_event_rule" "vlm_event" {
  name                = "vlm-daily-scheduled-task"
  schedule_expression = "cron(0 3 * * ? *)"  # Daily at 3 AM UTC
}

resource "aws_cloudwatch_event_target" "crawler_target" {
  rule      = aws_cloudwatch_event_rule.crawler_event.name
  arn       = aws_ecs_cluster.ecs_cluster.arn
  role_arn  = aws_iam_role.ecs_task_execution_role.arn

  ecs_target {
    task_definition_arn = aws_ecs_task_definition.crawler_task.arn
    task_count          = 1
    launch_type         = "FARGATE"

    network_configuration {
      subnets         = var.subnet_ids
      security_groups = [aws_security_group.ecs_sg.id]
      assign_public_ip = true
    }
  }
}

resource "aws_cloudwatch_event_target" "vlm_target" {
  rule      = aws_cloudwatch_event_rule.vlm_event.name
  arn       = aws_ecs_cluster.ecs_cluster.arn
  role_arn  = aws_iam_role.ecs_task_execution_role.arn

  ecs_target {
    task_definition_arn = aws_ecs_task_definition.vlm_task.arn
    task_count          = 1
    launch_type         = "FARGATE"

    network_configuration {
      subnets         = var.subnet_ids
      security_groups = [aws_security_group.ecs_sg.id]
      assign_public_ip = true
    }
  }
}

resource "aws_iam_role_policy" "eventbridge_ecs_policy" {
  role = aws_iam_role.ecs_task_execution_role.id

  policy = jsonencode({
    Version = "2012-10-17",
    Statement = [
      {
        Effect   = "Allow",
        Action   = "ecs:RunTask",
        Resource = "*"
      },
      {
        Effect   = "Allow",
        Action   = "iam:PassRole",
        Resource = aws_iam_role.ecs_task_execution_role.arn
      }
    ]
  })
}
