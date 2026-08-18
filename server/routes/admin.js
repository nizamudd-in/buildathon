import { Router } from "express";
import { randomUUID, timingSafeEqual } from "node:crypto";
import { db, rowToRegistration } from "../db.js";
import { createAdminSession, requireAdmin } from "../middleware/adminAuth.js";
import { generateRegistrationNumber } from "../utils/registrationId.js";
import { sendRegistrationConfirmation } from "../services/emailService.js";

export const adminRouter = Router();

const getByIdStmt = db.prepare("SELECT * FROM registrations WHERE id = ?");
const getByUtrStmt = db.prepare(
  "SELECT id FROM registrations WHERE utr = ? AND id != ?"
);
const listStmt = db.prepare("SELECT * FROM registrations ORDER BY createdAt DESC");

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a));
  const bufB = Buffer.from(String(b));
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

// POST /api/admin/login
adminRouter.post("/login", (req, res) => {
  const password = typeof req.body?.password === "string" ? req.body.password : "";
  const expected = process.env.ADMIN_PASSWORD;

  if (!expected) {
    console.error("[admin] ADMIN_PASSWORD is not configured on the server.");
    return res.status(500).json({ error: "Admin login is not configured." });
  }
  if (!password || !safeEqual(password, expected)) {
    return res.status(401).json({ error: "Incorrect password." });
  }

  const token = randomUUID();
  createAdminSession(token);
  res.json({ token });
});

// GET /api/admin/registrations — full list, authenticated.
adminRouter.get("/registrations", requireAdmin, (_req, res) => {
  const rows = listStmt.all().map(rowToRegistration);
  res.json(rows);
});

// POST /api/admin/registrations/:id/verify-payment
adminRouter.post("/registrations/:id/verify-payment", requireAdmin, async (req, res) => {
  const row = getByIdStmt.get(req.params.id);
  if (!row) return res.status(404).json({ error: "Registration not found." });
  const reg = rowToRegistration(row);

  if (reg.paymentMethod !== "UPI") {
    return res.status(400).json({ error: "Payment method is not UPI." });
  }
  if (reg.amount !== 100) {
    return res.status(400).json({ error: "Amount does not match the confirmed ₹100 fee." });
  }
  if (!reg.utr) {
    return res.status(400).json({ error: "No UTR has been submitted for this registration yet." });
  }
  const clashing = getByUtrStmt.get(reg.utr, reg.id);
  if (clashing) {
    return res.status(409).json({ error: "This UTR is already used by another registration." });
  }

  const now = new Date().toISOString();
  const registrationNumber = reg.registrationNumber || generateRegistrationNumber();

  db.prepare(
    `UPDATE registrations
       SET paymentStatus = 'paid',
           paymentVerified = 1,
           paymentVerifiedAt = ?,
           registrationStatus = 'confirmed',
           registrationNumber = ?,
           updatedAt = ?
     WHERE id = ?`
  ).run(now, registrationNumber, now, reg.id);

  let updated = rowToRegistration(getByIdStmt.get(reg.id));

  // Send confirmation email — only ever on the paid+verified+confirmed path,
  // and only once per registration (see the confirmationEmailSent guard).
  let emailResult = { success: false, skipped: true };
  if (
    updated.paymentStatus === "paid" &&
    updated.paymentVerified === true &&
    updated.registrationStatus === "confirmed" &&
    !updated.confirmationEmailSent
  ) {
    emailResult = await sendRegistrationConfirmation(updated);
    if (emailResult.success) {
      const sentAt = new Date().toISOString();
      db.prepare(
        "UPDATE registrations SET confirmationEmailSent = 1, confirmationEmailSentAt = ?, updatedAt = ? WHERE id = ?"
      ).run(sentAt, sentAt, reg.id);
    } else {
      // Verification itself still stands — email failure never reverses payment/registration state.
      console.error(`[admin] Confirmation email failed for ${reg.id}:`, emailResult.error);
    }
    updated = rowToRegistration(getByIdStmt.get(reg.id));
  }

  res.json({ registration: updated, emailSent: emailResult.success });
});

// POST /api/admin/registrations/:id/reject-payment
adminRouter.post("/registrations/:id/reject-payment", requireAdmin, (req, res) => {
  const row = getByIdStmt.get(req.params.id);
  if (!row) return res.status(404).json({ error: "Registration not found." });

  const now = new Date().toISOString();
  db.prepare(
    `UPDATE registrations
       SET paymentStatus = 'rejected',
           registrationStatus = 'payment_failed',
           updatedAt = ?
     WHERE id = ?`
  ).run(now, row.id);

  res.json({ registration: rowToRegistration(getByIdStmt.get(row.id)) });
});

// POST /api/admin/registrations/:id/resend-confirmation
adminRouter.post("/registrations/:id/resend-confirmation", requireAdmin, async (req, res) => {
  const row = getByIdStmt.get(req.params.id);
  if (!row) return res.status(404).json({ error: "Registration not found." });
  const reg = rowToRegistration(row);

  if (reg.registrationStatus !== "confirmed" || reg.paymentStatus !== "paid" || !reg.paymentVerified) {
    return res
      .status(400)
      .json({ error: "Only confirmed, paid, verified registrations can receive this email." });
  }

  const emailResult = await sendRegistrationConfirmation(reg);
  if (emailResult.success) {
    const sentAt = new Date().toISOString();
    db.prepare(
      "UPDATE registrations SET confirmationEmailSent = 1, confirmationEmailSentAt = ?, updatedAt = ? WHERE id = ?"
    ).run(sentAt, sentAt, reg.id);
  } else {
    console.error(`[admin] Resend confirmation email failed for ${reg.id}:`, emailResult.error);
  }

  res.json({
    registration: rowToRegistration(getByIdStmt.get(reg.id)),
    emailSent: emailResult.success,
    emailError: emailResult.success ? undefined : emailResult.error,
  });
});
