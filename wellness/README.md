

**Tech**
- FastAPI + Uvicorn
- PostgreSQL + SQLAlchemy + Alembic-like migrations (raw SQL provided)
- JWT Auth (HS256)
- Role-based access (patient, provider, admin)
- AWS Lambda functions (SES email, Webhooks, Document intake to S3, Analytics events to Firehose)
- Serverless Framework IaC (`infra/serverless.yml`) + minimal AWS SAM (`infra/template-sam.yaml`)
- Dockerfile + docker-compose for local dev

**High-level entities**
- users, organizations, memberships
- programs (retreats / hospital services), program_sessions
- applications (onboarding forms), application_fields, documents
- appointments, messages, payments (stub), audit_logs

**Quickstart**

```bash
# 1) copy .env.example to .env and set secrets
cp .env.example .env

# 2) start postgres + api
docker-compose up --build

# 3) run migrations
python scripts/migrate.py

# 4) open docs
open http://localhost:8000/docs
```

**Deploy (Lambda + API Gateway)**
```bash
# package & deploy with Serverless Framework
cd infra
npm i
sls deploy
```

