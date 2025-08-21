const express = require('express');
const mysql = require('mysql2/promise');

const app = express();
const port = 8001;

// Middleware
app.use(express.json());

// Database connection
const db = mysql.createPool({
  host: 'localhost',
  port: 3306,
  user: 'root',
  password: '',
  database: 'Fiberix',
  socketPath: '/Applications/XAMPP/xamppfiles/var/mysql/mysql.sock',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Root route
app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    service: 'fiberix-backend-simple',
    message: 'Fiberix ISP Management Platform',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// Health check
app.get('/healthz', (req, res) => {
  res.json({
    status: 'ok',
    service: 'fiberix-backend-simple',
    timestamp: new Date().toISOString()
  });
});

// Test database connection
app.get('/test-db', async (req, res) => {
  try {
    const [users] = await db.query('SELECT COUNT(*) as count FROM users');
    res.json({
      message: 'Database connection successful',
      userCount: users[0].count
    });
  } catch (error) {
    res.status(500).json({
      error: 'Database connection failed',
      message: error.message
    });
  }
});

// Start server
app.listen(port, () => {
  console.log(`✅ Simple Fiberix backend running on http://localhost:${port}`);
  console.log(`🏥 Health: http://localhost:${port}/healthz`);
  console.log(`🗄️  Database test: http://localhost:${port}/test-db`);
}); 