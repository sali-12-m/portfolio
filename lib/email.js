import { Resend } from "resend";

function cleanEnv(value) {
  return value?.trim().replace(/^["']|["']$/g, "") || "";
}

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function sendViaBrevo({ apiKey, fromEmail, toEmail, name, email, subject, message }) {
  if (apiKey.startsWith("xsmtpsib-")) {
    throw new Error(
      "BREVO_API_KEY is a Brevo SMTP key (xsmtpsib-). Use a Brevo REST API key (xkeysib-) from SMTP & API -> API Keys."
    );
  }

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

async function sendViaResend({ apiKey, fromEmail, toEmail, name, email, subject, message }) {
  const resend = new Resend(apiKey);
  const { data, error } = await resend.emails.send({
    from: fromEmail,
    to: [toEmail],
    replyTo: email,
    subject: `[Portfolio] ${subject} — from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
  });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function sendContactEmail({ name, email, subject, message }) {
  const brevoKey = cleanEnv(process.env.BREVO_API_KEY);
  const resendKey = cleanEnv(process.env.RESEND_API_KEY);
  const to = cleanEnv(process.env.BREVO_TO_EMAIL || process.env.CONTACT_TO_EMAIL);
  const from = cleanEnv(process.env.BREVO_SENDER_EMAIL || process.env.CONTACT_FROM_EMAIL);
  const cleanSubject = subject?.trim() || "Portfolio inquiry";

  if (!to || !from) {
    throw new Error("CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL environment variables are required");
  }

  if (brevoKey) {
    try {
      return await sendViaBrevo({
        apiKey: brevoKey,
        fromEmail: from,
        toEmail: to,
        name,
        email,
        subject: cleanSubject,
        message,
      });
    } catch (brevoError) {
      if (!resendKey) {
        throw brevoError;
      }
      console.error("Brevo delivery failed, falling back to Resend:", brevoError);
    }
  }

  if (resendKey) {
    return sendViaResend({
      apiKey: resendKey,
      fromEmail: from,
      toEmail: to,
      name,
      email,
      subject: cleanSubject,
      message,
    });
  }

  throw new Error("BREVO_API_KEY (or RESEND_API_KEY) is missing in environment variables");
}
