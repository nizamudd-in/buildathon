import { db } from "../db.js";

const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours

const getSessionStmt = db.prepare("SELECT * FROM admin_sessions WHERE token = ?");
const deleteSessionStmt = db.prepare("DELETE FROM admin_sessions WHERE token = ?");
const insertSessionStmt = db.prepare(
  "INSERT INTO admin_sessions (token, createdAt, expiresAt) VALUES (?, ?, ?)"
);

export function createAdminSession(token) {
  const now = new Date();
  const expiresAt = new Date(now.getTime() + SESSION_TTL_MS);
  insertSessionStmt.run(token, now.toISOString(), expiresAt.toISOString());
}

/** Express middleware — requires a valid, unexpired admin session token. */
export function requireAdmin(req, res, next) {
  const header = req.get("authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice(7).trim() : null;

  if (!token) {
    return res.status(401).json({ error: "Admin authentication required." });
  }

  const session = getSessionStmt.get(token);
  if (!session) {
    return res.status(401).json({ error: "Invalid or expired admin session." });
  }
  if (new Date(session.expiresAt).getTime() < Date.now()) {
    deleteSessionStmt.run(token);
    return res.status(401).json({ error: "Admin session expired. Please log in again." });
  }

  next();
}
