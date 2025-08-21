import { Router } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { db } from "../config/db";
import { logError } from "../lib/errorLogger";

const router = Router();
const JWT_SECRET = process.env['JWT_SECRET'] || "dev_secret";
const JWT_EXPIRES_IN = process.env['JWT_EXPIRES_IN'] || "7d";

function norm<T extends Record<string, any>>(b: T) {
  return {
    firstName: b.firstName ?? b.first_name,
    lastName:  b.lastName  ?? b.last_name,
    email:     b.email,
    username:  b.username,
    password:  b.password,
  };
}

// POST /api/v1/auth/register
router.post("/register", async (req, res) => {
  const body = norm(req.body || {});
  const { firstName, lastName, email, username, password } = body;

  if (!firstName || !lastName || !email || !username || !password) {
    await logError({
      eventType: "auth_register_failed",
      route: "/api/v1/auth/register",
      message: "Missing fields",
      userIdentifier: email || username,
      ip: req.ip,
      payload: body,
    });
    return res.status(400).json({ error: "Missing fields" });
  }

  try {
    const [existsEmail]: any = await db.query("SELECT id FROM users WHERE email = ?", [email]);
    if (existsEmail.length) return res.status(409).json({ error: "Email already in use" });

    const [existsUser]: any = await db.query("SELECT id FROM users WHERE username = ?", [username]);
    if (existsUser.length) return res.status(409).json({ error: "Username already in use" });

    const hash = await bcrypt.hash(password, 10);
    const [result]: any = await db.query(
      `INSERT INTO users (first_name, last_name, email, username, password, role)
       VALUES (?, ?, ?, ?, ?, 'customer')`,
      [firstName, lastName, email, username, hash]
    );

    const [rows]: any = await db.query("SELECT id, first_name, last_name, email, username, role, created_at FROM users WHERE id = ?", [result.insertId]);
    res.status(201).json({ user: rows[0] });
  } catch (e: any) {
    await logError({
      eventType: "auth_register_failed",
      route: "/api/v1/auth/register",
      message: e.message,
      userIdentifier: email || username,
      ip: req.ip,
      payload: body,
    });
    res.status(500).json({ error: "Registration failed" });
  }
});

// POST /api/v1/auth/login (email OR username)
router.post("/login", async (req, res) => {
  const b = req.body || {};
  const identifier = b.email || b.username;
  const password = b.password;

  if (!identifier || !password) {
    await logError({
      eventType: "auth_login_failed",
      route: "/api/v1/auth/login",
      message: "Missing credentials",
      userIdentifier: identifier,
      ip: req.ip,
      payload: b,
    });
    return res.status(400).json({ error: "Missing credentials" });
  }

  try {
    const isEmail = String(identifier).includes("@");
    const sql = isEmail
      ? "SELECT * FROM users WHERE email = ? LIMIT 1"
      : "SELECT * FROM users WHERE username = ? LIMIT 1";
    const [rows]: any = await db.query(sql, [identifier]);

    if (!rows.length) {
      await logError({
        eventType: "auth_login_failed",
        route: "/api/v1/auth/login",
        message: "User not found",
        userIdentifier: identifier,
        ip: req.ip,
      });
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const user = rows[0];
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      await logError({
        eventType: "auth_login_failed",
        route: "/api/v1/auth/login",
        message: "Bad password",
        userIdentifier: identifier,
        ip: req.ip,
      });
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    res.json({
      token,
      user: {
        id: user.id,
        first_name: user.first_name,
        last_name: user.last_name,
        email: user.email,
        username: user.username,
        role: user.role,
        created_at: user.created_at,
      },
    });
  } catch (e: any) {
    await logError({
      eventType: "auth_login_failed",
      route: "/api/v1/auth/login",
      message: e.message,
      userIdentifier: identifier,
      ip: req.ip,
      payload: { hasPassword: !!password },
    });
    res.status(500).json({ error: "Login failed" });
  }
});

export default router; 