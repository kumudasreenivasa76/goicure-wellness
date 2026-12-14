# Wellspring Backend Deployment Guide

## Quick Start with Docker

### 1. Local Development Setup

```bash
cd wellness

# Copy environment file
cp .env.example .env

# Edit .env with your configuration
nano .env

# Start services
make docker-up

# Run migrations
make migrate

# Check logs
docker-compose logs -f api
```

The API will be available at `http://localhost:8000`

### 2. Database Migrations

```bash
# Run all migrations
make migrate

# Or manually
python scripts/migrate.py
```

### 3. Test the API

```bash
# Health check
curl http://localhost:8000/healthz

# API documentation
open http://localhost:8000/docs

# Create a user
curl -X POST http://localhost:8000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"testpass123"}'

# Login
curl -X POST http://localhost:8000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"testpass123"}'
```

## AWS Deployment

### Prerequisites

1. AWS Account with appropriate permissions
2. AWS CLI configured
3. Docker installed
4. PostgreSQL database (RDS recommended)

### Option 1: AWS ECS with Fargate

1. **Build and Push Docker Image**

```bash
# Login to ECR
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin YOUR_ECR_URL

# Build image
docker build -t wellspring-api .

# Tag image
docker tag wellspring-api:latest YOUR_ECR_URL/wellspring-api:latest

# Push image
docker push YOUR_ECR_URL/wellspring-api:latest
```

2. **Create ECS Task Definition** (task-definition.json):

```json
{
  "family": "wellspring-api",
  "networkMode": "awsvpc",
  "requiresCompatibilities": ["FARGATE"],
  "cpu": "256",
  "memory": "512",
  "containerDefinitions": [
    {
      "name": "wellspring-api",
      "image": "YOUR_ECR_URL/wellspring-api:latest",
      "portMappings": [
        {
          "containerPort": 8000,
          "protocol": "tcp"
        }
      ],
      "environment": [
        {"name": "APP_NAME", "value": "Wellspring Wellness Platform"}
      ],
      "secrets": [
        {"name": "DATABASE_URL", "valueFrom": "arn:aws:secretsmanager:REGION:ACCOUNT:secret:wellspring/database-url"},
        {"name": "SECRET_KEY", "valueFrom": "arn:aws:secretsmanager:REGION:ACCOUNT:secret:wellspring/secret-key"}
      ],
      "logConfiguration": {
        "logDriver": "awslogs",
        "options": {
          "awslogs-group": "/ecs/wellspring-api",
          "awslogs-region": "us-east-1",
          "awslogs-stream-prefix": "ecs"
        }
      }
    }
  ]
}
```

3. **Deploy to ECS**

```bash
# Create ECS cluster
aws ecs create-cluster --cluster-name wellspring-cluster

# Register task definition
aws ecs register-task-definition --cli-input-json file://task-definition.json

# Create service
aws ecs create-service \
  --cluster wellspring-cluster \
  --service-name wellspring-api \
  --task-definition wellspring-api \
  --desired-count 2 \
  --launch-type FARGATE \
  --network-configuration "awsvpcConfiguration={subnets=[subnet-xxx],securityGroups=[sg-xxx],assignPublicIp=ENABLED}"
```

### Option 2: AWS Lambda (Serverless Framework)

1. **Install Serverless Framework**

```bash
npm install -g serverless
npm install --save-dev serverless-python-requirements
```

2. **Deploy Lambda Functions**

```bash
cd infra
serverless deploy --stage prod
```

3. **Set Environment Variables**

```bash
aws lambda update-function-configuration \
  --function-name wellspring-email-prod \
  --environment Variables={SES_FROM_EMAIL=noreply@wellspring.com}
```

### Option 3: AWS Elastic Beanstalk

1. **Create Elastic Beanstalk Application**

```bash
# Install EB CLI
pip install awsebcli

# Initialize EB
eb init -p docker wellspring-api --region us-east-1

# Create environment
eb create wellspring-prod

# Deploy
eb deploy
```

2. **Configure Environment Variables**

```bash
eb setenv DATABASE_URL="postgresql://..." SECRET_KEY="..." 
```

## Database Setup (AWS RDS)

### 1. Create PostgreSQL RDS Instance

```bash
aws rds create-db-instance \
  --db-instance-identifier wellspring-db \
  --db-instance-class db.t3.micro \
  --engine postgres \
  --engine-version 15.3 \
  --master-username wellspring \
  --master-user-password YOUR_SECURE_PASSWORD \
  --allocated-storage 20 \
  --vpc-security-group-ids sg-xxx \
  --db-name wellspring
```

### 2. Run Migrations

```bash
# Set DATABASE_URL
export DATABASE_URL="postgresql://wellspring:PASSWORD@RDS_ENDPOINT:5432/wellspring"

# Run migrations
python scripts/migrate.py
```

## AWS Services Configuration

### S3 Bucket for Uploads

```bash
# Create bucket
aws s3 mb s3://wellspring-uploads --region us-east-1

# Configure CORS
aws s3api put-bucket-cors --bucket wellspring-uploads --cors-configuration file://cors.json
```

cors.json:
```json
{
  "CORSRules": [
    {
      "AllowedOrigins": ["https://yourdomain.com"],
      "AllowedMethods": ["GET", "POST", "PUT"],
      "AllowedHeaders": ["*"],
      "MaxAgeSeconds": 3000
    }
  ]
}
```

### SES for Email

```bash
# Verify email address
aws ses verify-email-identity --email-address noreply@wellspring.com

# Send test email
aws ses send-email \
  --from noreply@wellspring.com \
  --to user@example.com \
  --subject "Test" \
  --text "Test message"
```

### Kinesis Firehose for Analytics

```bash
# Create delivery stream
aws firehose create-delivery-stream \
  --delivery-stream-name wellspring-analytics-prod \
  --delivery-stream-type DirectPut \
  --s3-destination-configuration file://firehose-config.json
```

## Monitoring and Logs

### CloudWatch Logs

```bash
# View logs
aws logs tail /ecs/wellspring-api --follow

# Create alarms
aws cloudwatch put-metric-alarm \
  --alarm-name wellspring-api-errors \
  --alarm-description "Alert on API errors" \
  --metric-name Errors \
  --namespace AWS/Lambda \
  --statistic Sum \
  --period 300 \
  --threshold 10 \
  --comparison-operator GreaterThanThreshold
```

## Security Best Practices

1. **Use AWS Secrets Manager**

```bash
# Store secrets
aws secretsmanager create-secret \
  --name wellspring/database-url \
  --secret-string "postgresql://..."

aws secretsmanager create-secret \
  --name wellspring/secret-key \
  --secret-string "your-secret-key"
```

2. **Enable SSL/TLS**
   - Use AWS Certificate Manager for SSL certificates
   - Configure ALB/CloudFront with HTTPS

3. **IAM Roles**
   - Create minimal permission IAM roles for services
   - Use instance profiles for EC2/ECS

4. **Security Groups**
   - Restrict database access to application subnets only
   - Allow only necessary ports

## CI/CD Pipeline (GitHub Actions Example)

```yaml
# .github/workflows/deploy.yml
name: Deploy to AWS

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Configure AWS credentials
        uses: aws-actions/configure-aws-credentials@v1
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: us-east-1
      
      - name: Build and push Docker image
        run: |
          docker build -t wellspring-api .
          aws ecr get-login-password | docker login --username AWS --password-stdin $ECR_URL
          docker tag wellspring-api:latest $ECR_URL/wellspring-api:latest
          docker push $ECR_URL/wellspring-api:latest
      
      - name: Deploy to ECS
        run: |
          aws ecs update-service --cluster wellspring-cluster --service wellspring-api --force-new-deployment
```

## Troubleshooting

### Common Issues

1. **Connection Refused**
   - Check security group rules
   - Verify network configuration
   - Check if service is running

2. **Database Connection Failed**
   - Verify DATABASE_URL format
   - Check RDS security group
   - Ensure database is publicly accessible (if needed)

3. **Migration Errors**
   - Check database permissions
   - Verify migration files
   - Review error logs

### Health Checks

```bash
# API health
curl https://api.wellspring.com/healthz

# Database connectivity
curl https://api.wellspring.com/healthz/db
```

## Cost Optimization

1. **Use Spot Instances** for non-critical workloads
2. **Enable Auto Scaling** based on metrics
3. **Use S3 Lifecycle Policies** for old data
4. **Monitor with AWS Cost Explorer**

## Support

For issues or questions:
- GitHub Issues: https://github.com/yourorg/wellspring
- Email: support@wellspring.com
