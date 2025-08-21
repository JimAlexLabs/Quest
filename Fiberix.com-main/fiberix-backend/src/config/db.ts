import mysql from "mysql2/promise";
import dotenv from "dotenv";
dotenv.config();

const {
  DATABASE_HOST,
  DATABASE_PORT,
  DATABASE_NAME,
  DATABASE_USER,
  DATABASE_PASSWORD,
  DATABASE_SOCKET,
} = process.env;

const baseConfig = {
  user: DATABASE_USER || "root",
  database: DATABASE_NAME || "Fiberix",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
};

const config = DATABASE_SOCKET
  ? {
      ...baseConfig,
      socketPath: DATABASE_SOCKET,
      ...(DATABASE_PASSWORD && { password: DATABASE_PASSWORD }),
    }
  : {
      ...baseConfig,
      host: DATABASE_HOST || "localhost",
      port: Number(DATABASE_PORT || 3306),
      ...(DATABASE_PASSWORD && { password: DATABASE_PASSWORD }),
    };

export const db = mysql.createPool(config);

// Test database connection
export async function testConnection() {
  try {
    const connection = await db.getConnection();
    console.log('✅ Database connected successfully');
    connection.release();
    return true;
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    return false;
  }
} 