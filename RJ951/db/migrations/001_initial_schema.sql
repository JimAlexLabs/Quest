-- Initial database schema for Fiberix
-- Run this after setting up PostgreSQL

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Tenants table
CREATE TABLE IF NOT EXISTS "Tenants" (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  contact_email VARCHAR(255) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Users table
CREATE TABLE IF NOT EXISTS "Users" (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tenant_id UUID NOT NULL REFERENCES "Tenants"(id) ON DELETE CASCADE,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL CHECK (role IN ('superadmin', 'staff', 'customer')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Routers table
CREATE TABLE IF NOT EXISTS "Routers" (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tenant_id UUID NOT NULL REFERENCES "Tenants"(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  ip VARCHAR(45) NOT NULL,
  api_user VARCHAR(255) NOT NULL,
  api_pass VARCHAR(255) NOT NULL,
  site VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Packages table
CREATE TABLE IF NOT EXISTS "Packages" (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tenant_id UUID NOT NULL REFERENCES "Tenants"(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  type VARCHAR(20) NOT NULL CHECK (type IN ('hourly', 'daily', 'monthly', 'data')),
  price DECIMAL(10,2) NOT NULL,
  time_limit INTEGER, -- in minutes
  data_limit INTEGER, -- in MB
  speed_limit INTEGER, -- in kbps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Sessions table
CREATE TABLE IF NOT EXISTS "Sessions" (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES "Users"(id) ON DELETE CASCADE,
  router_id UUID REFERENCES "Routers"(id) ON DELETE SET NULL,
  package_id UUID NOT NULL REFERENCES "Packages"(id) ON DELETE CASCADE,
  mac_address VARCHAR(17) NOT NULL,
  start_time TIMESTAMP WITH TIME ZONE NOT NULL,
  end_time TIMESTAMP WITH TIME ZONE,
  data_used INTEGER DEFAULT 0, -- in MB
  status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'expired', 'disconnected')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Vouchers table
CREATE TABLE IF NOT EXISTS "Vouchers" (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tenant_id UUID NOT NULL REFERENCES "Tenants"(id) ON DELETE CASCADE,
  code VARCHAR(255) UNIQUE NOT NULL,
  package_id UUID NOT NULL REFERENCES "Packages"(id) ON DELETE CASCADE,
  is_used BOOLEAN DEFAULT FALSE,
  used_by UUID REFERENCES "Users"(id) ON DELETE SET NULL,
  used_at TIMESTAMP WITH TIME ZONE,
  expires_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Payments table
CREATE TABLE IF NOT EXISTS "Payments" (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES "Users"(id) ON DELETE CASCADE,
  tenant_id UUID NOT NULL REFERENCES "Tenants"(id) ON DELETE CASCADE,
  amount DECIMAL(10,2) NOT NULL,
  method VARCHAR(20) NOT NULL CHECK (method IN ('mpesa', 'stripe', 'paypal', 'voucher')),
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'success', 'failed')),
  mpesa_ref VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Logs table
CREATE TABLE IF NOT EXISTS "Logs" (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tenant_id UUID NOT NULL REFERENCES "Tenants"(id) ON DELETE CASCADE,
  type VARCHAR(20) NOT NULL CHECK (type IN ('session', 'payment', 'router', 'system')),
  message VARCHAR(500) NOT NULL,
  meta JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_tenant_id ON "Users"(tenant_id);
CREATE INDEX IF NOT EXISTS idx_users_email ON "Users"(email);
CREATE INDEX IF NOT EXISTS idx_routers_tenant_id ON "Routers"(tenant_id);
CREATE INDEX IF NOT EXISTS idx_packages_tenant_id ON "Packages"(tenant_id);
CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON "Sessions"(user_id);
CREATE INDEX IF NOT EXISTS idx_sessions_router_id ON "Sessions"(router_id);
CREATE INDEX IF NOT EXISTS idx_vouchers_tenant_id ON "Vouchers"(tenant_id);
CREATE INDEX IF NOT EXISTS idx_vouchers_code ON "Vouchers"(code);
CREATE INDEX IF NOT EXISTS idx_payments_user_id ON "Payments"(user_id);
CREATE INDEX IF NOT EXISTS idx_payments_tenant_id ON "Payments"(tenant_id);
CREATE INDEX IF NOT EXISTS idx_logs_tenant_id ON "Logs"(tenant_id);
CREATE INDEX IF NOT EXISTS idx_logs_type ON "Logs"(type); 