# Fiberix - WiFi Hotspot Management Platform

A full-stack cloud-based hotspot management platform similar to CentipID.com, with integration to MikroTik routers and Winbox, supporting multiple hotspot locations and routers.

## 🚀 Features

### 🔐 Authentication & Security

- JWT-based authentication with role-based access control
- Multi-tenant architecture (superadmin, staff, customer roles)
- Secure password hashing with bcrypt
- HTTPS support for production

### 📡 Router Management

- Add, edit, delete MikroTik routers
- Test router connections via API
- Automatic package synchronization to routers
- Real-time router status monitoring

### 💰 Package Management

- Create internet packages (hourly, daily, monthly, data-based)
- Set time limits, data limits, and speed limits
- Package assignment to tenants
- Flexible pricing structure

### 🎟️ Voucher System

- Generate bulk vouchers with custom expiry dates
- Export vouchers to PDF
- Voucher redemption tracking
- Filter vouchers by status (active, used, expired)

### 💳 Payment Integration

- M-Pesa Daraja API integration (STK Push)
- Payment webhook handling
- Payment history and reporting
- Support for multiple payment methods (M-Pesa, Stripe, PayPal)

### 📱 Customer Portal

- Public WiFi login interface (`/wifi`)
- MAC address detection (simulated)
- Package selection with pricing
- M-Pesa payment flow
- Real-time session monitoring

### 📊 Session Management

- Active session monitoring
- Automatic session expiry
- Data usage tracking
- Manual session disconnection
- MikroTik API integration

### 📧 Notifications

- SMS notifications via Twilio
- Email notifications via Nodemailer
- Payment confirmations
- Session expiry alerts

## 🛠️ Tech Stack

### Backend

- **Node.js** with Express.js
- **PostgreSQL** database with Sequelize ORM
- **JWT** for authentication
- **MikroTik API** integration via routeros-client
- **M-Pesa API** integration
- **Twilio** for SMS
- **Nodemailer** for email

### Frontend

- **React.js** with functional components and hooks
- **Tailwind CSS** for styling
- **Axios** for API requests
- **React Router** for navigation
- **Heroicons** for icons

### Deployment

- **Docker** containerization
- **Nginx** reverse proxy
- **Ubuntu VPS** deployment ready

## 📁 Project Structure

```
fiberix/
├── backend/                 # Node.js backend
│   ├── src/
│   │   ├── api/            # API routes
│   │   ├── controllers/    # Route controllers
│   │   ├── models/         # Sequelize models
│   │   ├── middlewares/    # Custom middlewares
│   │   ├── services/       # Business logic services
│   │   └── utils/          # Utility functions
│   ├── db/                 # Database migrations and seeds
│   └── package.json
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── contexts/       # React contexts
│   │   ├── pages/          # Page components
│   │   └── utils/          # Utility functions
│   └── package.json
├── docker/                 # Docker configuration
├── nginx/                  # Nginx configuration
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL 12+
- Docker (optional)
- MikroTik router with API access

### 1. Clone the Repository

```bash
git clone <repository-url>
cd fiberix
```

### 2. Backend Setup

```bash
cd backend
npm install

# Create .env file
cp .env.example .env
# Edit .env with your configuration

# Run database migrations
psql -U postgres -d fiberix -f db/migrations/001_initial_schema.sql
psql -U postgres -d fiberix -f db/seed/001_sample_data.sql

# Start development server
npm run dev
```

### 3. Frontend Setup

```bash
cd frontend
npm install

# Create .env file
echo "REACT_APP_API_URL=http://localhost:4000/api" > .env

# Start development server
npm start
```

### 4. Environment Variables

#### Backend (.env)

```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=fiberix
DB_USER=postgres
DB_PASS=your_password

# JWT
JWT_SECRET=your-super-secret-jwt-key

# M-Pesa
MPESA_BASE_URL=https://sandbox.safaricom.co.ke
MPESA_CONSUMER_KEY=your_consumer_key
MPESA_CONSUMER_SECRET=your_consumer_secret
MPESA_PASSKEY=your_passkey
MPESA_SHORTCODE=your_shortcode
MPESA_CALLBACK_URL=https://your-domain.com/api/payment/webhook

# Twilio
TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone

# Email
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
EMAIL_FROM=Fiberix <noreply@fiberix.com>
```

#### Frontend (.env)

```env
REACT_APP_API_URL=http://localhost:4000/api
```

## 📚 API Documentation

### Authentication Endpoints

#### POST /api/auth/register

Register a new tenant and superadmin user.

```json
{
  "tenantName": "My Business",
  "contactEmail": "admin@mybusiness.com",
  "adminEmail": "admin@mybusiness.com",
  "adminPassword": "securepassword"
}
```

#### POST /api/auth/login

Login with email and password.

```json
{
  "email": "admin@mybusiness.com",
  "password": "securepassword"
}
```

#### GET /api/auth/me

Get current user information (requires JWT token).

#### POST /api/auth/invite

Invite staff members (requires admin role).

```json
{
  "email": "staff@mybusiness.com",
  "role": "staff"
}
```

### Router Management

#### GET /api/routers

List all routers for the current tenant.

#### POST /api/routers

Add a new router.

```json
{
  "name": "Main Router",
  "ip": "192.168.1.1",
  "api_user": "admin",
  "api_pass": "password123",
  "site": "Main Office"
}
```

#### GET /api/routers/:id/test

Test router connection.

### Package Management

#### GET /api/packages

List all packages for the current tenant.

#### POST /api/packages

Create a new package.

```json
{
  "name": "1 Hour WiFi",
  "type": "hourly",
  "price": 2.0,
  "time_limit": 60,
  "data_limit": null,
  "speed_limit": 1024
}
```

### Voucher Management

#### GET /api/vouchers

List vouchers with optional status filter.

#### POST /api/vouchers/generate

Generate new vouchers.

```json
{
  "package_id": "uuid",
  "count": 10,
  "expires_in_days": 30
}
```

#### GET /api/vouchers/export

Export vouchers as PDF.

### Payment Integration

#### POST /api/payment/stk

Initiate M-Pesa STK Push (public endpoint).

```json
{
  "phone": "254700000000",
  "package_id": "uuid",
  "mac_address": "00:1B:44:11:3A:B7"
}
```

#### POST /api/payment/webhook

M-Pesa webhook callback (public endpoint).

### Session Management

#### GET /api/sessions

List active sessions.

#### POST /api/sessions/:id/disconnect

Disconnect a session.

## 🌐 Frontend Routes

### Admin Dashboard

- `/admin` - Dashboard overview
- `/admin/routers` - Router management
- `/admin/packages` - Package management
- `/admin/vouchers` - Voucher management
- `/admin/sessions` - Session monitoring
- `/admin/payments` - Payment history

### Customer Portal

- `/wifi` - WiFi login page
- `/wifi/packages` - Package selection
- `/wifi/payment` - Payment page
- `/wifi/session` - Active session page

## 🔧 Deployment

### Docker Deployment

```bash
# Build and run with Docker Compose
docker-compose up -d
```

### Manual VPS Deployment

1. Set up Ubuntu VPS
2. Install Node.js, PostgreSQL, Nginx
3. Configure environment variables
4. Run database migrations
5. Build frontend and backend
6. Configure Nginx reverse proxy
7. Set up SSL certificates

## 🔒 Security Features

- JWT token authentication
- Role-based access control
- Password hashing with bcrypt
- CORS configuration
- Input validation and sanitization
- SQL injection prevention via Sequelize
- XSS protection

## 📱 Mobile Responsive

The frontend is fully responsive and works on:

- Desktop browsers
- Tablets
- Mobile phones
- Customer portal optimized for mobile devices

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:

- Email: support@fiberix.com
- Documentation: [Link to docs]
- Issues: [GitHub Issues]

## 🔄 Roadmap

- [ ] Real-time notifications
- [ ] Advanced analytics dashboard
- [ ] Multi-language support
- [ ] Mobile app development
- [ ] Advanced router configurations
- [ ] Bulk operations
- [ ] API rate limiting
- [ ] Advanced reporting
- [ ] Integration with more payment gateways
- [ ] White-label solutions

---

## 🚀 Production Launch Checklist

- [ ] Set up domain DNS to VPS
- [ ] Run deployment script (`deploy/setup.sh`)
- [ ] Set environment variables from `.env.production`
- [ ] Run SSL setup script (`deploy/ssl_setup.sh`)
- [ ] Test backend API at `https://fiberix.com/api/status`
- [ ] Visit `https://fiberix.com` (frontend)
- [ ] Connect MikroTik router and apply Winbox script
- [ ] Test M-Pesa STK push (sandbox)
- [ ] Upgrade M-Pesa to production credentials

---

**Fiberix** - Professional WiFi Hotspot Management Platform
