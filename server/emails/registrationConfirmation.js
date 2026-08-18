function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Table-safe, inline-CSS HTML email. Email clients strip <style> blocks and
 * modern CSS unpredictably, so every rule here is inline and the layout is
 * built from nested tables rather than flex/grid.
 */
export function createRegistrationConfirmationEmail(registration) {
  const {
    teamName,
    leaderName,
    members = [],
    registrationNumber,
    amount,
    utr,
  } = registration;

  const memberNames = members
    .map((m) => m?.name)
    .filter(Boolean)
    .join(", ") || "—";

  const siteUrl = process.env.PUBLIC_SITE_URL || "https://example.com";
  const contactEmail = process.env.OFFICIAL_CONTACT_EMAIL || "";

  const row = (label, value) => `
    <tr>
      <td style="padding:10px 0;border-bottom:1px solid #2a1012;font-family:'Courier New',Courier,monospace;font-size:12px;letter-spacing:1px;color:#b8b8b8;text-transform:uppercase;">${escapeHtml(
        label
      )}</td>
      <td align="right" style="padding:10px 0;border-bottom:1px solid #2a1012;font-family:Arial,Helvetica,sans-serif;font-size:15px;color:#f5f5f5;">${value}</td>
    </tr>
  `;

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>BUILTATHON 2026 — Registration Confirmed</title>
  </head>
  <body style="margin:0;padding:0;background-color:#050505;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#050505;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background-color:#0b0b0b;border:1px solid #2a1012;">

            <!-- header -->
            <tr>
              <td align="center" style="padding:36px 24px 20px;border-bottom:2px solid #d71920;">
                <div style="font-family:Arial,Helvetica,sans-serif;font-weight:900;font-size:28px;letter-spacing:2px;color:#f5f5f5;text-transform:uppercase;">BUILTATHON</div>
                <div style="font-family:'Courier New',Courier,monospace;font-size:12px;letter-spacing:2px;color:#d71920;text-transform:uppercase;margin-top:6px;">E-CELL BIET &nbsp;·&nbsp; 2026</div>
              </td>
            </tr>

            <!-- heading -->
            <tr>
              <td align="center" style="padding:32px 24px 8px;">
                <div style="font-family:Arial,Helvetica,sans-serif;font-weight:900;font-size:22px;letter-spacing:1px;color:#f5f5f5;text-transform:uppercase;">Registration Confirmed</div>
              </td>
            </tr>
            <tr>
              <td align="center" style="padding:0 24px 28px;">
                <div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#b8b8b8;">Your team is officially registered for BUILTATHON 2026.</div>
              </td>
            </tr>

            <!-- details table -->
            <tr>
              <td style="padding:0 24px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                  ${row("Team", escapeHtml(teamName))}
                  ${row("Team Leader", escapeHtml(leaderName))}
                  ${row("Team Members", escapeHtml(memberNames))}
                  ${row(
                    "Registration ID",
                    `<span style="font-family:'Courier New',Courier,monospace;color:#ff2a32;">${escapeHtml(
                      registrationNumber
                    )}</span>`
                  )}
                  ${row(
                    "Payment Status",
                    `<span style="color:#4caf50;font-weight:bold;">PAID &#10003;</span>`
                  )}
                  ${row("Payment Method", "UPI")}
                  ${row("Amount Paid", `&#8377;${escapeHtml(amount)}`)}
                  ${row(
                    "UTR / Transaction ID",
                    `<span style="font-family:'Courier New',Courier,monospace;">${escapeHtml(
                      utr
                    )}</span>`
                  )}
                </table>
              </td>
            </tr>

            <!-- mission statement -->
            <tr>
              <td align="center" style="padding:32px 24px 8px;">
                <div style="font-family:Arial,Helvetica,sans-serif;font-weight:900;font-size:16px;letter-spacing:1px;color:#f5f5f5;text-transform:uppercase;">Your mission starts now.</div>
              </td>
            </tr>

            <!-- CTA -->
            <tr>
              <td align="center" style="padding:24px 24px 36px;">
                <table role="presentation" cellpadding="0" cellspacing="0">
                  <tr>
                    <td align="center" style="background-color:#d71920;">
                      <a href="${siteUrl}" style="display:inline-block;padding:14px 32px;font-family:'Courier New',Courier,monospace;font-size:13px;letter-spacing:1px;color:#ffffff;text-decoration:none;text-transform:uppercase;">View BUILTATHON</a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- footer -->
            <tr>
              <td align="center" style="padding:20px 24px 32px;border-top:1px solid #2a1012;">
                <div style="font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.8;color:#666666;">
                  BUILTATHON 2026 &nbsp;·&nbsp; E-CELL BIET<br />
                  This is an automated confirmation email.<br />
                  ${
                    contactEmail
                      ? `For registration/payment questions: <a href="mailto:${escapeHtml(
                          contactEmail
                        )}" style="color:#d71920;text-decoration:none;">${escapeHtml(contactEmail)}</a>`
                      : ""
                  }
                </div>
              </td>
            </tr>

          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}
