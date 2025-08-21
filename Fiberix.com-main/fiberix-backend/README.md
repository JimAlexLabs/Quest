# Fiberix ISP Management Platform - Unified Node.js Backend

A comprehensive ISP management platform backend built with Node.js, TypeScript, Prisma, and BullMQ. This unified backend replaces the previous Django + Node.js dual-backend architecture while preserving all business functionality.

## 🚀 Features

- **Unified Architecture**: Single Node.js backend replacing Django + Node.js
- **TypeScript**: Full type safety and modern development experience
- **Prisma ORM**: Type-safe database operations with PostgreSQL
- **BullMQ**: Background job processing (replaces Celery)
- **Socket.IO**: Real-time WebSocket communication
- **JWT Authentication**: Secure token-based authentication
- **AdminJS**: Admin panel (replaces Django admin)
- **MikroTik Integration**: Router provisioning and management
- **Payment Gateways**: M-Pesa, Stripe, PayPal integration
- **Redis Caching**: High-performance caching layer
- **Docker Ready**: Complete containerization setup

## 📋 Table of Contents

- [Quick Start](#quick-start)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [API Documentation](#api-documentation)
- [Database Schema](#database-schema)
- [Development](#development)
- [Deployment](#deployment)
- [Architecture](#architecture)

## 🏃‍♂️ Quick Start

### Using Docker (Recommended)

1. **Clone and setup**

   ```bash
   git clone <repository-url>
   cd fiberix-backend
   cp env.example .env
   # Edit .env with your configuration
   ```

2. **Start services**

   ```bash
   docker-compose up -d
   ```

3. **Access the application**
   - API: http://localhost:8000/api/v1/
   - Admin Panel: http://localhost:8000/admin
   - API Docs: http://localhost:8000/api-docs
   - BullMQ Dashboard: http://localhost:3001

### Manual Installation

```bash
# Install dependencies
npm install

# Setup environment
cp env.example .env
# Edit .env with your configuration

# Setup database
npm run db:generate
npm run db:push
npm run db:seed

# Start development server
npm run dev
```

## 📋 Prerequisites

- **Node.js**: 18.x or higher
- **PostgreSQL**: 13.x or higher
- **Redis**: 6.x or higher
- **Docker & Docker Compose** (for containerized deployment)

## 🛠️ Installation

### Option 1: Docker Installation

#### Step 1: Environment Setup

```bash
# Copy environment file
cp env.example .env
```

Edit `.env` with your configuration:

```env
# Required
JWT_SECRET=your-super-secret-jwt-key
DATABASE_URL=postgresql://fiberix_user:fiberix_password@localhost:5432/fiberix_db
REDIS_URL=redis://localhost:6379

# Optional (for production)
MPESA_CONSUMER_KEY=your-mpesa-key
MPESA_CONSUMER_SECRET=your-mpesa-secret
STRIPE_SECRET_KEY=your-stripe-secret
```

#### Step 2: Start Services

```bash
# Start all services
docker-compose up -d

# Check status
docker-compose ps

# View logs
docker-compose logs -f backend
```

#### Step 3: Initialize Database

```bash
# Run migrations and seed data
docker-compose exec backend npm run db:push
docker-compose exec backend npm run db:seed
```

### Option 2: Manual Installation

#### Backend Setup

```bash
# Install dependencies
npm install

# Setup environment
cp env.example .env
# Edit .env with your configuration

# Generate Prisma client
npm run db:generate

# Run database migrations
npm run db:push

# Seed database
npm run db:seed

# Build application
npm run build

# Start server
npm start
```

## ⚙️ Configuration

### Environment Variables

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `NODE_ENV` | Environment mode | `development` | No |
| `PORT` | Server port | `8000` | No |
| `JWT_SECRET` | JWT signing secret | - | Yes |
| `DATABASE_URL` | PostgreSQL connection | - | Yes |
| `REDIS_URL` | Redis connection | - | Yes |
| `MPESA_CONSUMER_KEY` | M-Pesa API key | - | No |
| `STRIPE_SECRET_KEY` | Stripe secret key | - | No |

### Database Configuration

The application uses Prisma ORM with PostgreSQL. Key configuration:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/fiberix_db?schema=public"
```

### Redis Configuration

Redis is used for caching and BullMQ job queues:

```env
REDIS_URL=redis://localhost:6379
REDIS_PASSWORD=your-redis-password
```

## 📚 API Documentation

### Base URL

```
http://localhost:8000/api/v1
```

### Authentication

All API endpoints require JWT authentication (except login/register):

```bash
# Login
POST /auth/login
{
  "email": "user@example.com",
  "password": "password123"
}

# Use token in headers
Authorization: Bearer <jwt-token>
```

### Core Endpoints

#### Authentication

- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `POST /auth/refresh` - Refresh token
- `POST /auth/logout` - User logout
- `GET /auth/me` - Get current user

#### Customers

- `GET /customers` - List customers
- `POST /customers` - Create customer
- `GET /customers/:id` - Get customer
- `PUT /customers/:id` - Update customer
- `DELETE /customers/:id` - Delete customer

#### Devices

- `GET /devices` - List devices
- `POST /devices` - Create device
- `GET /devices/:id` - Get device
- `PUT /devices/:id` - Update device
- `POST /devices/:id/provision` - Provision device

#### Billing

- `GET /invoices` - List invoices
- `POST /invoices/generate` - Generate invoices
- `GET /invoices/:id` - Get invoice
- `POST /invoices/:id/pay` - Process payment

#### Support

- `GET /tickets` - List tickets
- `POST /tickets` - Create ticket
- `GET /tickets/:id` - Get ticket
- `PUT /tickets/:id` - Update ticket

### WebSocket Events

```javascript
// Connect to WebSocket
const socket = io('http://localhost:8000');

// Listen for device updates
socket.on('device:update', (data) => {
  console.log('Device updated:', data);
});

// Listen for payment notifications
socket.on('payment:received', (data) => {
  console.log('Payment received:', data);
});
```

## 🗄️ Database Schema

The application uses Prisma with the following main entities:

### Core Models

- **User** - Authentication and user management
- **Customer** - Customer information and billing
- **Device** - Network devices and monitoring
- **Invoice** - Billing and invoicing
- **Payment** - Payment processing
- **Ticket** - Support tickets
- **Task** - Field operations

### Relationships

```mermaid
erDiagram
    User ||--o{ Customer : "assigned_to"
    Customer ||--o{ Device : "has"
    Customer ||--o{ Invoice : "receives"
    Invoice ||--o{ Payment : "has"
    Customer ||--o{ Ticket : "creates"
    Device ||--o{ Task : "requires"
```

## 🔧 Development

### Project Structure

```
fiberix-backend/
├── src/
│   ├── config/           # Configuration files
│   ├── modules/          # Business logic modules
│   │   ├── auth/         # Authentication
│   │   ├── customers/    # Customer management
│   │   ├── devices/      # Device management
│   │   ├── billing/      # Billing & payments
│   │   ├── support/      # Support tickets
│   │   └── analytics/    # Analytics & reports
│   ├── middleware/       # Express middleware
│   ├── utils/            # Utility functions
│   ├── jobs/             # BullMQ background jobs
│   └── index.ts          # Application entry point
├── prisma/               # Database schema
├── docker/               # Docker configuration
├── tests/                # Test files
└── package.json
```

### Development Commands

```bash
# Development
npm run dev              # Start development server
npm run build            # Build for production
npm run type-check       # TypeScript type checking

# Database
npm run db:generate      # Generate Prisma client
npm run db:push          # Push schema to database
npm run db:migrate       # Run migrations
npm run db:seed          # Seed database
npm run db:studio        # Open Prisma Studio

# Testing
npm test                 # Run tests
npm run test:watch       # Watch mode
npm run test:coverage    # Coverage report

# Linting
npm run lint             # ESLint
npm run lint:fix         # Auto-fix linting issues
npm run format           # Prettier formatting
```

### Adding New Modules

1. **Create module structure**:

   ```bash
   mkdir -p src/modules/newmodule
   touch src/modules/newmodule/{controller,service,routes}.ts
   ```

2. **Define Prisma model** in `prisma/schema.prisma`

3. **Create controller** with business logic

4. **Create service** for data operations

5. **Create routes** and register in main router

6. **Add tests** in `tests/` directory

## 🚀 Deployment

### Production Deployment

#### 1. Environment Setup

```bash
# Set production environment
export NODE_ENV=production
export JWT_SECRET=your-production-secret
export DATABASE_URL=your-production-db-url
```

#### 2. Docker Deployment

```bash
# Build and start production services
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d

# Run database migrations
docker-compose exec backend npm run db:migrate

# Seed production data
docker-compose exec backend npm run db:seed
```

#### 3. SSL Configuration

```bash
# Generate SSL certificates
mkdir -p nginx/ssl
openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
  -keyout nginx/ssl/nginx.key \
  -out nginx/ssl/nginx.crt
```

### Scaling

```bash
# Scale backend services
docker-compose up -d --scale backend=3

# Scale BullMQ workers
docker-compose up -d --scale worker=2
```

## 🏗️ Architecture

### Technology Stack

- **Runtime**: Node.js 18.x
- **Language**: TypeScript
- **Framework**: Express.js
- **Database**: PostgreSQL with Prisma ORM
- **Cache**: Redis
- **Job Queue**: BullMQ
- **WebSockets**: Socket.IO
- **Admin Panel**: AdminJS
- **Documentation**: Swagger/OpenAPI

### Key Components

1. **Authentication Module**: JWT-based auth with refresh tokens
2. **Customer Management**: Complete CRM functionality
3. **Device Management**: MikroTik integration and monitoring
4. **Billing Engine**: Automated invoicing and payment processing
5. **Support System**: Ticket management and field operations
6. **Analytics**: Business intelligence and reporting

### Background Jobs

The application uses BullMQ for background processing:

- **Invoice Generation**: Automated recurring billing
- **Payment Processing**: Payment gateway integrations
- **Device Monitoring**: Real-time device status checks
- **Email/SMS**: Notification delivery
- **Report Generation**: Analytics and reporting

### Security Features

- JWT authentication with refresh tokens
- Rate limiting and request throttling
- CORS configuration
- Security headers (Helmet)
- Input validation with Zod
- SQL injection prevention (Prisma)
- XSS protection

## 📊 Monitoring

### Health Checks

- **Application**: `GET /healthz`
- **Database**: Automatic connection monitoring
- **Redis**: Connection health checks
- **BullMQ**: Queue monitoring

### Logging

```bash
# View application logs
docker-compose logs -f backend

# View database logs
docker-compose logs -f postgres

# View Redis logs
docker-compose logs -f redis
```

### Metrics

- **BullMQ Dashboard**: http://localhost:3001
- **AdminJS**: http://localhost:8000/admin
- **API Documentation**: http://localhost:8000/api-docs

## 🔍 Troubleshooting

### Common Issues

#### Database Connection

```bash
# Check database status
docker-compose exec postgres psql -U fiberix_user -d fiberix_db -c "SELECT 1;"

# Reset database
docker-compose down -v
docker-compose up -d postgres
docker-compose exec backend npm run db:push
```

#### Redis Connection

```bash
# Check Redis status
docker-compose exec redis redis-cli ping

# Reset Redis
docker-compose down -v
docker-compose up -d redis
```

#### Build Issues

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Rebuild Docker image
docker-compose build --no-cache backend
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: [API Docs](http://localhost:8000/api-docs)
- **Issues**: [GitHub Issues](https://github.com/your-org/fiberix-backend/issues)
- **Email**: support@fiberixconnect.com

---

**Fiberix ISP Management Platform** - Empowering ISPs with modern management solutions.
