import { Resend } from "resend";

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function sendViaBrevo({ apiKey, fromEmail, toEmail, name, email, subject, message }) {
  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      accept: "application/json",
      "content-type": "application/json",
      "api-key": apiKey,
    },
    body: JSON.stringify({
      sender: {
        name: "Portfolio Contact",
        email: fromEmail,
      },
      to: [{ email: toEmail }],
      replyTo: {
        email,
        name,
      },
      subject: `[Portfolio] ${subject} — from ${name}`,
      textContent: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
      htmlContent: `
        <div style="font-family: sans-serif; line-height: 1.6; color: #14192b;">
          <h2 style="margin: 0 0 12px;">New Portfolio Inquiry</h2>
          <p style="margin: 4px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p style="margin: 4px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p style="margin: 4px 0;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <hr style="margin: 16px 0; border: none; border-top: 1px solid #d5dceb;" />
          <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
        </div>
      `,
    }),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data?.message || `Brevo API error (${response.status})`);
  }

  return data;
}

export async function sendContactEmail({ name, email, subject, message }) {
  const brevoKey = process.env.BREVO_API_KEY?.trim();
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const to = (process.env.BREVO_TO_EMAIL || process.env.CONTACT_TO_EMAIL)?.trim();
  const from = (process.env.BREVO_SENDER_EMAIL || process.env.CONTACT_FROM_EMAIL)?.trim();
  const cleanSubject = subject?.trim() || "Portfolio inquiry";

  if (!to || !from) {
    throw new Error("CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL environment variables are required");
  }

  if (brevoKey) {
    return sendViaBrevo({
      apiKey: brevoKey,
      fromEmail: from,
      toEmail: to,
      name,
      email,
      subject: cleanSubject,
      message,
    });
  }

  if (resendKey) {
    const resend = new Resend(resendKey);
    const { data, error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: email,
      subject: `[Portfolio] ${cleanSubject} — from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${cleanSubject}\n\n${message}`,
    });

    if (error) {
      throw new Error(error.message);
    }

    return data;
  }

  throw new Error("BREVO_API_KEY is missing in environment variables");
}
