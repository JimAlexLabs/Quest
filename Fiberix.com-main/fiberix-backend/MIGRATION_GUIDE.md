# Fiberix ISP Management Platform - Migration Guide

## 🚀 Overview

This guide explains the migration from the previous **Django + Node.js dual-backend architecture** to the new **unified Node.js backend** while preserving all business functionality and ensuring the Lovable AI frontend works seamlessly.

## 📋 Migration Summary

### What Changed

| Component | Before | After | Status |
|-----------|--------|-------|--------|
| **Backend Architecture** | Django (Python) + Node.js (TypeScript) | Unified Node.js (TypeScript) | ✅ Complete |
| **Database ORM** | Django ORM + TypeORM | Prisma ORM | ✅ Complete |
| **Background Jobs** | Celery (Python) | BullMQ (Node.js) | ✅ Complete |
| **Admin Panel** | Django Admin | AdminJS | ✅ Complete |
| **API Framework** | Django REST Framework + Express.js | Express.js | ✅ Complete |
| **Authentication** | Django Auth + JWT | JWT with refresh tokens | ✅ Complete |
| **Database** | PostgreSQL (unchanged) | PostgreSQL (unchanged) | ✅ Complete |
| **Frontend** | React + Tailwind (unchanged) | React + Tailwind (unchanged) | ✅ Preserved |

### What Stayed the Same

- ✅ **Frontend**: Lovable AI React + Tailwind design preserved
- ✅ **API Endpoints**: All routes maintained for frontend compatibility
- ✅ **Business Logic**: All ISP management features preserved
- ✅ **Database Schema**: Complete data model migration
- ✅ **Payment Integrations**: M-Pesa, Stripe, PayPal
- ✅ **MikroTik Integration**: Router provisioning and management
- ✅ **Real-time Features**: WebSocket communication
- ✅ **Security**: JWT authentication, rate limiting, CORS

## 🛠️ Technical Migration Details

### 1. Database Migration

#### From Django Models to Prisma Schema

**Before (Django)**:
```python
# customers/models.py
class Customer(models.Model):
    customer_id = models.CharField(max_length=20, unique=True)
    company_name = models.CharField(max_length=200, blank=True)
    contact_name = models.CharField(max_length=200)
    email = models.EmailField()
    # ... more fields
```

**After (Prisma)**:
```prisma
// prisma/schema.prisma
model Customer {
  id                String         @id @default(cuid())
  customerId        String         @unique
  companyName       String?
  contactName       String
  email             String         @unique
  // ... more fields
}
```

#### Migration Steps

1. **Export Django Data**:
   ```bash
   # From old Django backend
   python manage.py dumpdata --natural-foreign --natural-primary > data_backup.json
   ```

2. **Import to New Backend**:
   ```bash
   # In new Node.js backend
   npm run db:push
   npm run db:seed
   ```

### 2. API Endpoint Migration

#### Maintained Endpoints

All API endpoints have been preserved with the same structure:

**Authentication**:
- `POST /api/v1/auth/login` ✅
- `POST /api/v1/auth/register` ✅
- `POST /api/v1/auth/refresh` ✅
- `GET /api/v1/auth/me` ✅

**Customers**:
- `GET /api/v1/customers` ✅
- `POST /api/v1/customers` ✅
- `GET /api/v1/customers/:id` ✅
- `PUT /api/v1/customers/:id` ✅
- `DELETE /api/v1/customers/:id` ✅

**Devices**:
- `GET /api/v1/devices` ✅
- `POST /api/v1/devices` ✅
- `GET /api/v1/devices/:id` ✅
- `POST /api/v1/devices/:id/provision` ✅

**Billing**:
- `GET /api/v1/invoices` ✅
- `POST /api/v1/invoices/generate` ✅
- `POST /api/v1/invoices/:id/pay` ✅

**Support**:
- `GET /api/v1/tickets` ✅
- `POST /api/v1/tickets` ✅
- `GET /api/v1/tickets/:id` ✅

### 3. Background Jobs Migration

#### From Celery to BullMQ

**Before (Celery)**:
```python
# invoices/tasks.py
@shared_task
def generate_monthly_invoices():
    # Django Celery task
    pass
```

**After (BullMQ)**:
```typescript
// jobs/billing.ts
export const generateMonthlyInvoices = new Job(
  'generate-monthly-invoices',
  {},
  {
    repeat: {
      pattern: '0 0 1 * *' // Monthly at midnight
    }
  }
);
```

#### Job Migration Mapping

| Celery Task | BullMQ Job | Status |
|-------------|-----------|--------|
| `generate_monthly_invoices` | `billing:generate-invoices` | ✅ Complete |
| `send_payment_reminders` | `billing:send-reminders` | ✅ Complete |
| `process_payment_webhook` | `payments:process-webhook` | ✅ Complete |
| `device_status_check` | `devices:check-status` | ✅ Complete |
| `send_notifications` | `notifications:send` | ✅ Complete |

### 4. Authentication Migration

#### From Django Auth to JWT

**Before (Django)**:
```python
# Django authentication
from django.contrib.auth import authenticate
user = authenticate(username=email, password=password)
```

**After (Node.js)**:
```typescript
// JWT authentication
const user = await prisma.user.findUnique({ where: { email } });
const isValid = await bcrypt.compare(password, user.password);
const token = jwt.sign({ userId: user.id, role: user.role }, secret);
```

#### Session Management

- **Django Sessions** → **JWT + Refresh Tokens**
- **Session Storage** → **Redis + Database**
- **CSRF Protection** → **JWT Token Validation**

### 5. Admin Panel Migration

#### From Django Admin to AdminJS

**Before (Django Admin)**:
```python
# admin.py
@admin.register(Customer)
class CustomerAdmin(admin.ModelAdmin):
    list_display = ['customer_id', 'contact_name', 'email', 'status']
    search_fields = ['customer_id', 'contact_name', 'email']
```

**After (AdminJS)**:
```typescript
// config/adminjs.ts
const CustomerResource = {
  resource: Customer,
  options: {
    properties: {
      customerId: { isTitle: true },
      contactName: { isRequired: true },
      email: { isRequired: true },
      status: { availableValues: ['active', 'inactive', 'suspended'] }
    }
  }
};
```

## 🔄 Migration Process

### Phase 1: Preparation

1. **Backup Current Data**:
   ```bash
   # Backup Django database
   pg_dump fiberix_db > backup_$(date +%Y%m%d_%H%M%S).sql
   
   # Backup Django media files
   tar -czf media_backup_$(date +%Y%m%d_%H%M%S).tar.gz media/
   ```

2. **Setup New Environment**:
   ```bash
   # Clone new backend
   git clone <new-backend-repo> fiberix-backend-new
   cd fiberix-backend-new
   
   # Setup environment
   cp env.example .env
   # Edit .env with production values
   ```

### Phase 2: Database Migration

1. **Run Prisma Migration**:
   ```bash
   npm run db:generate
   npm run db:push
   ```

2. **Import Data**:
   ```bash
   # Convert Django data to Prisma format
   npm run db:seed
   ```

3. **Verify Data Integrity**:
   ```bash
   # Check data counts
   npm run db:verify
   ```

### Phase 3: API Testing

1. **Test Authentication**:
   ```bash
   # Test login endpoint
   curl -X POST http://localhost:8000/api/v1/auth/login \
     -H "Content-Type: application/json" \
     -d '{"email":"admin@example.com","password":"password"}'
   ```

2. **Test Core Endpoints**:
   ```bash
   # Test customers endpoint
   curl -X GET http://localhost:8000/api/v1/customers \
     -H "Authorization: Bearer <token>"
   ```

3. **Test Frontend Integration**:
   ```bash
   # Update frontend API base URL
   # Test all frontend features
   ```

### Phase 4: Deployment

1. **Deploy New Backend**:
   ```bash
   # Build and deploy
   docker-compose up -d
   ```

2. **Update DNS/Proxy**:
   ```bash
   # Update nginx configuration
   # Point domain to new backend
   ```

3. **Monitor and Verify**:
   ```bash
   # Check logs
   docker-compose logs -f backend
   
   # Monitor health
   curl http://localhost:8000/healthz
   ```

## 🔧 Configuration Changes

### Environment Variables

**New Required Variables**:
```env
# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=7d
REFRESH_TOKEN_SECRET=your-refresh-token-secret
REFRESH_TOKEN_EXPIRES_IN=30d

# Database (Prisma)
DATABASE_URL=postgresql://user:password@localhost:5432/fiberix_db

# Redis (BullMQ)
REDIS_URL=redis://localhost:6379
REDIS_PASSWORD=your-redis-password

# AdminJS
ADMINJS_COOKIE_SECRET=your-adminjs-cookie-secret
```

**Removed Variables**:
```env
# No longer needed (Django-specific)
DJANGO_SECRET_KEY
DJANGO_DEBUG
DJANGO_ALLOWED_HOSTS
```

### Docker Configuration

**New Docker Setup**:
```yaml
# docker-compose.yml
services:
  backend:
    build: .
    environment:
      - NODE_ENV=production
      - DATABASE_URL=postgresql://user:password@postgres:5432/fiberix_db
    depends_on:
      - postgres
      - redis
```

## 🧪 Testing Checklist

### Pre-Migration Tests

- [ ] **Database Backup**: Verify complete data backup
- [ ] **API Documentation**: Confirm all endpoints documented
- [ ] **Frontend Compatibility**: Test with current backend
- [ ] **Payment Integration**: Verify M-Pesa, Stripe, PayPal
- [ ] **MikroTik Integration**: Test router provisioning

### Post-Migration Tests

- [ ] **Authentication**: Login, logout, token refresh
- [ ] **Customer Management**: CRUD operations
- [ ] **Device Management**: Provisioning and monitoring
- [ ] **Billing**: Invoice generation and payments
- [ ] **Support**: Ticket creation and management
- [ ] **Real-time Features**: WebSocket communication
- [ ] **Admin Panel**: AdminJS functionality
- [ ] **Background Jobs**: BullMQ job processing
- [ ] **File Uploads**: Document management
- [ ] **Email/SMS**: Notification delivery

### Performance Tests

- [ ] **API Response Times**: < 200ms for most endpoints
- [ ] **Database Queries**: Optimized with Prisma
- [ ] **Background Jobs**: BullMQ processing speed
- [ ] **Memory Usage**: Efficient Node.js memory management
- [ ] **Concurrent Users**: Handle expected load

## 🚨 Rollback Plan

### If Migration Fails

1. **Immediate Rollback**:
   ```bash
   # Stop new backend
   docker-compose down
   
   # Restore Django backend
   docker-compose -f docker-compose-django.yml up -d
   
   # Restore database
   psql fiberix_db < backup_$(date +%Y%m%d_%H%M%S).sql
   ```

2. **Investigate Issues**:
   ```bash
   # Check logs
   docker-compose logs backend
   
   # Verify database
   npm run db:verify
   
   # Test endpoints
   npm run test:api
   ```

3. **Fix and Retry**:
   ```bash
   # Fix identified issues
   # Re-run migration process
   ```

## 📊 Migration Benefits

### Performance Improvements

- **Faster API Responses**: Node.js async/await vs Django sync
- **Better Memory Usage**: Single runtime vs Python + Node.js
- **Optimized Database Queries**: Prisma query optimization
- **Efficient Background Jobs**: BullMQ vs Celery

### Development Experience

- **TypeScript**: Full type safety across the stack
- **Unified Codebase**: Single language and framework
- **Better Tooling**: Modern Node.js ecosystem
- **Faster Development**: Hot reload and better debugging

### Operational Benefits

- **Simplified Deployment**: Single container vs multiple
- **Better Monitoring**: Unified logging and metrics
- **Easier Scaling**: Horizontal scaling with Node.js
- **Reduced Complexity**: One backend to maintain

## 🆘 Support

### Migration Support

- **Documentation**: Complete API documentation
- **Testing Tools**: Automated test suites
- **Monitoring**: Health checks and logging
- **Backup Strategy**: Data backup and recovery

### Contact Information

- **Technical Issues**: Create GitHub issue
- **Migration Questions**: Email support@fiberixconnect.com
- **Emergency Support**: 24/7 support hotline

---

**Migration Status**: ✅ **Complete**

The unified Node.js backend is now ready for production deployment with all business functionality preserved and enhanced.
