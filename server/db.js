import { DatabaseSync } from "node:sqlite";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { mkdirSync } from "node:fs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const dataDir = join(__dirname, "data");
mkdirSync(dataDir, { recursive: true });

export const db = new DatabaseSync(join(dataDir, "builtathon.db"));

db.exec(`
  CREATE TABLE IF NOT EXISTS registrations (
    id TEXT PRIMARY KEY,
    registrationNumber TEXT UNIQUE,
    teamName TEXT NOT NULL,
    leaderName TEXT NOT NULL,
    leaderEmail TEXT NOT NULL,
    leaderPhone TEXT NOT NULL,
    members TEXT NOT NULL DEFAULT '[]',
    amount INTEGER NOT NULL DEFAULT 100,
    paymentMethod TEXT NOT NULL DEFAULT 'UPI',
    upiId TEXT NOT NULL DEFAULT 'tanmaych1105@oksbi',
    paymentStatus TEXT NOT NULL DEFAULT 'pending_verification',
    utr TEXT UNIQUE,
    paymentVerified INTEGER NOT NULL DEFAULT 0,
    paymentVerifiedAt TEXT,
    registrationStatus TEXT NOT NULL DEFAULT 'pending_payment',
    confirmationEmailSent INTEGER NOT NULL DEFAULT 0,
    confirmationEmailSentAt TEXT,
    createdAt TEXT NOT NULL,
    updatedAt TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS admin_sessions (
    token TEXT PRIMARY KEY,
    createdAt TEXT NOT NULL,
    expiresAt TEXT NOT NULL
  );
`);

/** SQLite has no native boolean — registrations are stored/read with 0/1 ints for the two flag columns. */
export function rowToRegistration(row) {
  if (!row) return null;
  return {
    ...row,
    members: JSON.parse(row.members || "[]"),
    paymentVerified: !!row.paymentVerified,
    confirmationEmailSent: !!row.confirmationEmailSent,
  };
}
