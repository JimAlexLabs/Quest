const mysql = require('mysql2/promise');

async function testConnection() {
  try {
    const connection = await mysql.createConnection({
      host: 'localhost',
      port: 3306,
      user: 'root',
      password: '',
      database: 'Fiberix',
      socketPath: '/Applications/XAMPP/xamppfiles/var/mysql/mysql.sock'
    });

    console.log('✅ Database connection successful');
    
    const [rows] = await connection.execute('SELECT * FROM users LIMIT 1');
    console.log('✅ Query successful:', rows.length, 'users found');
    
    await connection.end();
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
  }
}

testConnection(); 