import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { db } from "./config/db";
import { logError } from "./lib/errorLogger";
import authRouter from "./routes/auth";

dotenv.config();
const app = express();

app.use(cors({ origin: process.env['CORS_ORIGIN'] || "*", credentials: true }));
app.use(express.json());

// health
app.get("/health", async (_req, res) => {
  try {
    const [rows] = await db.query("SELECT NOW() AS ts");
    // @ts-ignore
    return res.json({ status: "ok", db: rows?.[0]?.ts || null });
  } catch (e:any) {
    return res.status(500).json({ status: "down", error: e.message });
  }
});

// api
app.use(`/api/v1/auth`, authRouter);

// root
app.get("/", (_req, res) => res.json({ service: "fiberix-backend", version: "1.0" }));

// global error handler (must be last)
app.use((err: any, req: any, res: any, _next: any) => {
  console.error("Unhandled error:", err);
  logError({
    eventType: "unhandled_error",
    route: req.originalUrl || req.url,
    message: err?.message || String(err),
    userIdentifier: req.body?.email || req.body?.username,
    ip: req.ip,
    payload: { body: req.body, params: req.params, query: req.query }
  });
  res.status(500).json({ error: "Internal error" });
});

// start
const PORT = Number(process.env['PORT'] || 8000);
app.listen(PORT, "0.0.0.0", () => console.log(`fiberix backend listening on 0.0.0.0:${PORT}`));

process.on("unhandledRejection", (r) => console.error("unhandledRejection", r));
process.on("uncaughtException", (e) => console.error("uncaughtException", e));