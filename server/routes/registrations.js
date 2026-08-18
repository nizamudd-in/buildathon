import { Router } from "express";
import { randomUUID } from "node:crypto";
import { db, rowToRegistration } from "../db.js";
import { validateRegistrationPayload, isValidUtr } from "../utils/validators.js";
import { maskEmail } from "../utils/maskEmail.js";

export const registrationsRouter = Router();

// Server-enforced payment facts — the frontend never gets to set these.
const FIXED_AMOUNT = 100;
const FIXED_PAYMENT_METHOD = "UPI";
const FIXED_UPI_ID = "tanmaych1105@oksbi";

const insertStmt = db.prepare(`
  INSERT INTO registrations (
    id, registrationNumber, teamName, leaderName, leaderEmail, leaderPhone, members,
    amount, paymentMethod, upiId, paymentStatus, utr, paymentVerified, paymentVerifiedAt,
    registrationStatus, confirmationEmailSent, confirmationEmailSentAt, createdAt, updatedAt
  ) VALUES (
    @id, NULL, @teamName, @leaderName, @leaderEmail, @leaderPhone, @members,
    @amount, @paymentMethod, @upiId, @paymentStatus, NULL, 0, NULL,
    @registrationStatus, 0, NULL, @createdAt, @updatedAt
  )
`);

const getByIdStmt = db.prepare("SELECT * FROM registrations WHERE id = ?");
const getByUtrStmt = db.prepare("SELECT id FROM registrations WHERE utr = ?");
const setUtrStmt = db.prepare(
  "UPDATE registrations SET utr = ?, registrationStatus = ?, updatedAt = ? WHERE id = ?"
);

/** Fields safe to return on the unauthenticated /:id lookup — no phone, no raw email. */
function toPublicRegistration(reg) {
  return {
    id: reg.id,
    registrationNumber: reg.registrationNumber,
    teamName: reg.teamName,
    leaderName: reg.leaderName,
    leaderEmailMasked: maskEmail(reg.leaderEmail),
    memberCount: reg.members.length,
    amount: reg.amount,
    paymentMethod: reg.paymentMethod,
    upiId: reg.upiId,
    paymentStatus: reg.paymentStatus,
    utr: reg.utr,
    registrationStatus: reg.registrationStatus,
    confirmationEmailSent: reg.confirmationEmailSent,
    createdAt: reg.createdAt,
  };
}

// POST /api/registrations — create a new team registration.
registrationsRouter.post("/", (req, res) => {
  const { valid, errors, data } = validateRegistrationPayload(req.body);
  if (!valid) {
    return res.status(400).json({ error: "Invalid registration data.", fieldErrors: errors });
  }

  const now = new Date().toISOString();
  const row = {
    id: randomUUID(),
    teamName: data.teamName,
    leaderName: data.leaderName,
    leaderEmail: data.leaderEmail,
    leaderPhone: data.leaderPhone,
    members: JSON.stringify(data.members),
    amount: FIXED_AMOUNT,
    paymentMethod: FIXED_PAYMENT_METHOD,
    upiId: FIXED_UPI_ID,
    paymentStatus: "pending_verification",
    registrationStatus: "pending_payment",
    createdAt: now,
    updatedAt: now,
  };

  insertStmt.run(row);
  const created = rowToRegistration(getByIdStmt.get(row.id));
  res.status(201).json(toPublicRegistration(created));
});

// GET /api/registrations/:id — status lookup for the payment/success pages.
registrationsRouter.get("/:id", (req, res) => {
  const row = getByIdStmt.get(req.params.id);
  if (!row) return res.status(404).json({ error: "Registration not found." });
  res.json(toPublicRegistration(rowToRegistration(row)));
});

// POST /api/registrations/:id/payment-details — submit UTR after paying.
registrationsRouter.post("/:id/payment-details", (req, res) => {
  const row = getByIdStmt.get(req.params.id);
  if (!row) return res.status(404).json({ error: "Registration not found." });

  const utrRaw = typeof req.body?.utr === "string" ? req.body.utr.trim() : "";
  if (!isValidUtr(utrRaw)) {
    return res.status(400).json({ error: "Enter a valid UTR / transaction ID." });
  }

  const clashing = getByUtrStmt.get(utrRaw);
  if (clashing && clashing.id !== row.id) {
    return res.status(409).json({ error: "THIS TRANSACTION ID HAS ALREADY BEEN SUBMITTED." });
  }

  setUtrStmt.run(utrRaw, "pending_verification", new Date().toISOString(), row.id);
  const updated = rowToRegistration(getByIdStmt.get(row.id));
  res.json(toPublicRegistration(updated));
});
