# Wellspring Backend

A comprehensive wellness platform backend built with FastAPI, PostgreSQL, and AWS services.

## Architecture

```
wellness/
├── app/
│   ├── api/              # API endpoints
│   │   ├── auth.py       # Authentication
│   │   ├── users.py      # User management
│   │   ├── programs.py   # Program management
│   │   ├── organizations.py  # Organization management
│   │   ├── applications.py   # Application submissions
│   │   ├── appointments.py   # Appointment scheduling
│   │   ├── documents.py      # Document management
│   │   └── payments.py       # Payment processing
│   ├── core/             # Core functionality
│   │   ├── config.py     # Configuration
│   │   └── security.py   # JWT & security
│   ├── db/               # Database
│   │   ├── base.py       # Base models
│   │   └── session.py    # DB session
│   ├── middleware/       # Middleware
│   │   ├── error_handler.py  # Error handling
│   │   └── logging.py         # Request logging
│   ├── models/           # SQLAlchemy models
│   │   └── models.py     # All database models
│   ├── schemas/          # Pydantic schemas
│   │   ├── auth.py
│   │   ├── users.py
│   │   ├── programs.py
│   │   └── organizations.py
│   ├── services/         # Business logic
│   │   └── auth_service.py
│   └── main.py           # FastAPI app entry
├── infra/                # Infrastructure
│   ├── lambda/           # AWS Lambda functions
│   │   ├── email_handler.py
│   │   ├── presign_upload.py
│   │   └── webhook_handler.py
│   ├── serverless.yml    # Serverless Framework config
│   └── template-sam.yaml # AWS SAM template
├── migrations/           # Database migrations
│   └── 001_init.sql
├── scripts/              # Utility scripts
│   └── migrate.py        # Migration runner
├── tests/                # Tests
│   ├── conftest.py       # Test configuration
│   └── test_auth.py      # Auth tests
├── .env.example          # Environment variables template
├── docker-compose.yml    # Docker configuration
├── Dockerfile            # Docker image
├── Makefile              # Common commands
└── requirements.txt      # Python dependencies
```

## Data Models

### Core Entities
- **Users**: Authentication and user profiles (patient/provider/admin roles)
- **Organizations**: Retreats, clinics, hospitals, spas
- **Memberships**: User-organization relationships
- **Programs**: Wellness programs offered by organizations
- **ProgramSessions**: Scheduled program instances
- **Applications**: User applications to programs with custom fields
- **Appointments**: Scheduled consultations/sessions
- **Documents**: File uploads (medical records, IDs, etc.)
- **Payments**: Payment tracking
- **Messages**: User-to-user messaging
- **AuditLog**: Activity tracking

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login and get JWT token

### Users
- `GET /users/me` - Get current user profile

### Organizations
- `POST /organizations` - Create organization (provider/admin)
- `GET /organizations` - List organizations
- `GET /organizations/{id}` - Get organization details
- `POST /organizations/{id}/members` - Add member to organization

### Programs
- `POST /programs` - Create program (provider/admin)
- `GET /programs` - List all programs
- `POST /programs/sessions` - Create program session (provider/admin)

### Applications
- `POST /applications` - Submit application
- `POST /applications/fields` - Create custom field (provider/admin)

### Appointments
- `POST /appointments` - Create appointment
- `GET /appointments` - List user appointments
- `GET /appointments/{id}` - Get appointment details
- `DELETE /appointments/{id}` - Cancel appointment

### Documents
- `POST /documents` - Upload document
- `GET /documents` - List user documents
- `GET /documents/{id}` - Get document details
- `DELETE /documents/{id}` - Delete document

### Payments
- `POST /payments` - Create payment
- `GET /payments` - List user payments
- `GET /payments/{id}` - Get payment details
- `PATCH /payments/{id}/status` - Update payment status (provider/admin)

### Lambda Functions
- `POST /lambda/email` - Send email via AWS SES
- `POST /lambda/presign-upload` - Get S3 presigned upload URL
- `POST /lambda/webhook` - Generic webhook sink to Firehose

## Setup

### Local Development

1. **Copy environment variables**:
```bash
cp .env.example .env
# Edit .env with your configuration
```

2. **Start PostgreSQL**:
```bash
make docker-up
```

3. **Install dependencies**:
```bash
make install
```

4. **Run migrations**:
```bash
make migrate
```

5. **Start server**:
```bash
make run
```

API will be available at `http://localhost:8000`
API documentation at `http://localhost:8000/docs`

### Environment Variables

See `.env.example` for all available configuration options.

Required:
- `DATABASE_URL` - PostgreSQL connection string
- `SECRET_KEY` - JWT signing key
- `CORS_ORIGINS` - Allowed CORS origins

Optional (for Lambda functions):
- `AWS_REGION`, `AWS_S3_BUCKET`, `SES_FROM_EMAIL`, `FIREHOSE_STREAM`

## Security

### Authentication
- JWT-based authentication
- Role-based access control (patient/provider/admin)
- Password hashing with bcrypt

### Authorization
- Role checks on protected endpoints
- User-specific data access controls
- Organization membership validation

## Database Migrations

Add new migrations to `migrations/` directory with sequential numbering:
```bash
migrations/
  001_init.sql
  002_add_feature.sql
```

Run migrations:
```bash
make migrate
```

## Testing

Run tests:
```bash
make test
```

## Deployment

### Docker
```bash
docker build -t wellspring-api .
docker run -p 8000:8000 --env-file .env wellspring-api
```

### AWS Lambda (Serverless Framework)
```bash
cd infra
serverless deploy --stage prod
```

## Monitoring & Logging

- Request logging middleware tracks all API calls
- Error handler middleware provides consistent error responses
- Audit logs track important user actions

## Development Commands

```bash
make help          # Show all commands
make install       # Install dependencies
make migrate       # Run migrations
make run           # Start dev server
make test          # Run tests
make docker-up     # Start Docker services
make docker-down   # Stop Docker services
make clean         # Clean temporary files
```
