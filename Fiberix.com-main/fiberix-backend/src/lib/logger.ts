import db from "../config/db"; // your MySQL connection pool

export async function logError({
  userId,
  email,
  username,
  endpoint,
  errorMessage,
  ip,
  userAgent,
}: {
  userId?: number;
  email?: string;
  username?: string;
  endpoint: string;
  errorMessage: string;
  ip?: string;
  userAgent?: string;
}) {
  try {
    await db.query(
      `INSERT INTO error_logs (user_id, email, username, endpoint, error_message, ip_address, user_agent)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [userId || null, email || null, username || null, endpoint, errorMessage, ip || null, userAgent || null]
    );
  } catch (err) {
    console.error("❌ Failed to log error:", err);
  }
} 