import { db } from "../config/db";

export async function logError(entry: {
  eventType: string;
  route: string;
  message: string;
  userIdentifier?: string;
  ip?: string;
  payload?: any;
}) {
  try {
    const payloadStr = entry.payload ? JSON.stringify(entry.payload).slice(0, 5000) : null;
    await db.query(
      `INSERT INTO error_logs (event_type, route, message, user_identifier, ip_address, payload_json)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [entry.eventType, entry.route, entry.message, entry.userIdentifier || null, entry.ip || null, payloadStr]
    );
  } catch (e) {
    console.error("error_logs insert failed:", (e as Error).message);
  }
}

export async function getErrorLogs(limit: number = 50) {
  try {
    const [rows] = await db.query(
      `SELECT * FROM error_logs ORDER BY created_at DESC LIMIT ?`,
      [limit]
    );
    return rows;
  } catch (err) {
    console.error('Failed to fetch error logs:', err);
    return [];
  }
} 