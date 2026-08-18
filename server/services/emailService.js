import { Resend } from "resend";
import { createRegistrationConfirmationEmail } from "../emails/registrationConfirmation.js";

let resendClient = null;
function getClient() {
  if (!process.env.RESEND_API_KEY) return null;
  if (!resendClient) resendClient = new Resend(process.env.RESEND_API_KEY);
  return resendClient;
}

/**
 * Sends the registration-confirmation email. Callers (the admin routes) are
 * responsible for the paymentStatus/paymentVerified/registrationStatus gate
 * and for the confirmationEmailSent duplicate-send guard — this function
 * only knows how to send, not when it's allowed to.
 */
export async function sendRegistrationConfirmation(registration) {
  const client = getClient();
  if (!client) {
    const error = "RESEND_API_KEY is not configured — confirmation email was not sent.";
    console.error(`[emailService] ${error}`);
    return { success: false, error };
  }

  const from = process.env.EMAIL_FROM;
  if (!from) {
    const error = "EMAIL_FROM is not configured — confirmation email was not sent.";
    console.error(`[emailService] ${error}`);
    return { success: false, error };
  }

  const subject = `BUILTATHON 2026 — Registration Confirmed | ${registration.teamName}`;
  const html = createRegistrationConfirmationEmail(registration);

  try {
    const result = await client.emails.send({
      from,
      to: registration.leaderEmail,
      subject,
      html,
    });
    if (result.error) {
      console.error("[emailService] Resend returned an error:", result.error);
      return { success: false, error: result.error.message || "Resend send failed." };
    }
    return { success: true, id: result.data?.id };
  } catch (err) {
    console.error("[emailService] Failed to send confirmation email:", err);
    return { success: false, error: err.message || "Unknown email error." };
  }
}
