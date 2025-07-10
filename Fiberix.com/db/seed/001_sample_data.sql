-- Sample data for Fiberix testing
-- Run this after the initial migration

-- Insert sample tenant
INSERT INTO "Tenants" (id, name, contact_email) VALUES 
('550e8400-e29b-41d4-a716-446655440001', 'Fiberix Demo', 'admin@fiberix.com');

-- Insert sample superadmin user (password: admin123)
INSERT INTO "Users" (id, tenant_id, email, password, role) VALUES 
('550e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440001', 'admin@fiberix.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J/HS.iK2O', 'superadmin');

-- Insert sample staff user (password: staff123)
INSERT INTO "Users" (id, tenant_id, email, password, role) VALUES 
('550e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440001', 'staff@fiberix.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J/HS.iK2O', 'staff');

-- Insert sample packages
INSERT INTO "Packages" (id, tenant_id, name, type, price, time_limit, data_limit, speed_limit) VALUES 
('550e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440001', '1 Hour', 'hourly', 2.00, 60, NULL, 1024),
('550e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440001', '1 Day', 'daily', 10.00, 1440, NULL, 2048),
('550e8400-e29b-41d4-a716-446655440006', '550e8400-e29b-41d4-a716-446655440001', '1 Month', 'monthly', 50.00, 43200, NULL, 4096),
('550e8400-e29b-41d4-a716-446655440007', '550e8400-e29b-41d4-a716-446655440001', '1GB Data', 'data', 5.00, NULL, 1024, 1024);

-- Insert sample router
INSERT INTO "Routers" (id, tenant_id, name, ip, api_user, api_pass, site) VALUES 
('550e8400-e29b-41d4-a716-446655440008', '550e8400-e29b-41d4-a716-446655440001', 'Main Router', '192.168.1.1', 'admin', 'password123', 'Main Office');

-- Insert sample vouchers
INSERT INTO "Vouchers" (id, tenant_id, code, package_id, expires_at) VALUES 
('550e8400-e29b-41d4-a716-446655440009', '550e8400-e29b-41d4-a716-446655440001', 'ABC12345', '550e8400-e29b-41d4-a716-446655440004', NOW() + INTERVAL '30 days'),
('550e8400-e29b-41d4-a716-446655440010', '550e8400-e29b-41d4-a716-446655440001', 'DEF67890', '550e8400-e29b-41d4-a716-446655440005', NOW() + INTERVAL '30 days'),
('550e8400-e29b-41d4-a716-446655440011', '550e8400-e29b-41d4-a716-446655440001', 'GHI11111', '550e8400-e29b-41d4-a716-446655440006', NOW() + INTERVAL '30 days');

-- Insert sample logs
INSERT INTO "Logs" (id, tenant_id, type, message, meta) VALUES 
('550e8400-e29b-41d4-a716-446655440012', '550e8400-e29b-41d4-a716-446655440001', 'system', 'System initialized', '{"version": "1.0.0"}'),
('550e8400-e29b-41d4-a716-446655440013', '550e8400-e29b-41d4-a716-446655440001', 'router', 'Router Main Router added', '{"router_id": "550e8400-e29b-41d4-a716-446655440008"}'); 