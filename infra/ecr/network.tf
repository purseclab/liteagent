# Security Group for ECS Task
resource "aws_security_group" "ecs_sg" {
  name        = "ecs-task-sg"
  description = "Security group for the ECS tasks"
  vpc_id      = "vpc-01ee2f7cbbcd9d285"

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

variable "subnet_ids" {
  type    = list(string)
  default = [
    "subnet-0b5283975081020e0",  # us-east-1b
    "subnet-06a22cd434a8c25ca",  # us-east-1a
    "subnet-0835250615eb9dfa1",  # us-east-1f
    "subnet-03290011c1a6e64ec",  # us-east-1e
    "subnet-04ba478205446ca83",  # us-east-1d
    "subnet-05792e41da6799e8a"   # us-east-1c
  ]
}
