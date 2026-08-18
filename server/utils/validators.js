// Server-side validation — the frontend validates too, but the backend
// never trusts it; this is the actual gate.
import { isValidEmail, isValidUtr } from "../../shared/validation.js";
import { isValidIndianPhone } from "../../shared/validation.js";

export { isValidEmail, isValidIndianPhone, isValidUtr };

export function validateRegistrationPayload(body) {
  const errors = {};

  if (!body || typeof body !== "object") {
    return { valid: false, errors: { _form: "Invalid request body." } };
  }

  const teamName = typeof body.teamName === "string" ? body.teamName.trim() : "";
  const leaderName = typeof body.leaderName === "string" ? body.leaderName.trim() : "";
  const leaderEmail = typeof body.leaderEmail === "string" ? body.leaderEmail.trim() : "";
  const leaderPhone = typeof body.leaderPhone === "string" ? body.leaderPhone.trim() : "";

  if (!teamName) errors.teamName = "Team name is required.";
  if (!leaderName) errors.leaderName = "Team leader name is required.";
  if (!leaderEmail) errors.leaderEmail = "Team leader email is required.";
  else if (!isValidEmail(leaderEmail)) errors.leaderEmail = "Enter a valid email address.";
  if (!leaderPhone) errors.leaderPhone = "Team leader phone is required.";
  else if (!isValidIndianPhone(leaderPhone)) {
    errors.leaderPhone = "Enter a valid 10-digit Indian mobile number.";
  }

  const membersInput = Array.isArray(body.members) ? body.members : [];
  const members = [];
  membersInput.forEach((m, i) => {
    const name = typeof m?.name === "string" ? m.name.trim() : "";
    const email = typeof m?.email === "string" ? m.email.trim() : "";
    if (!name && !email) return; // fully empty optional member row — skip
    if (email && !isValidEmail(email)) {
      errors[`member${i + 2}Email`] = `Member ${i + 2} email is invalid.`;
    }
    members.push({ name, email });
  });

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    data: { teamName, leaderName, leaderEmail, leaderPhone, members },
  };
}
