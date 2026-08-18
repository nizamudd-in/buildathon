/** "tanmay@gmail.com" -> "t***@gmail.com" */
export function maskEmail(email) {
  if (typeof email !== "string" || !email.includes("@")) return "";
  const [local, domain] = email.split("@");
  const maskedLocal = local.length <= 1 ? `${local}*` : `${local[0]}***`;
  return `${maskedLocal}@${domain}`;
}
