import { Resend } from "resend";

export async function sendContactEmail({ name, email, subject, message }) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();

  if (!apiKey || !to || !from) {
    throw new Error("Email service environment variables are missing");
  }

  const resend = new Resend(apiKey);
  const cleanSubject = subject?.trim() || "Portfolio inquiry";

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
