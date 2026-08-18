import { randomInt } from "node:crypto";
import { db } from "../db.js";

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O/1/I — avoids visual ambiguity
const YEAR_SUFFIX = "26";

function randomCode(length = 6) {
  let out = "";
  for (let i = 0; i < length; i += 1) {
    out += ALPHABET[randomInt(ALPHABET.length)];
  }
  return out;
}

const existsStmt = db.prepare("SELECT 1 FROM registrations WHERE registrationNumber = ?");

/** Generates a unique BT26-XXXXXX registration number, retrying on the rare collision. */
export function generateRegistrationNumber() {
  for (let attempt = 0; attempt < 20; attempt += 1) {
    const candidate = `BT${YEAR_SUFFIX}-${randomCode()}`;
    if (!existsStmt.get(candidate)) return candidate;
  }
  throw new Error("Could not generate a unique registration number after 20 attempts.");
}
