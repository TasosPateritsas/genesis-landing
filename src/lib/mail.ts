import { site } from "@/config/site";

export type Mail = {
  subject: string;
  text: string;
  /** The visitor's address, so replying to the notification answers them. */
  replyTo?: string;
};

const DEFAULT_API_URL = "https://api.emailjs.com/api/v1.0/email/send";

function oneLine(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

/**
 * Sends a notification to the shared inbox (info@, which Cloudflare Email Routing forwards to all three of us)
 * through EmailJS's REST API, called from the server so the private key never reaches the browser.
 *
 * Needs EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY and the secret EMAILJS_PRIVATE_KEY.
 * The template maps {{to_email}}, {{subject}}, {{message}} and {{reply_to}}. MAIL_API_URL is an optional override for tests.
 * Throws when anything is missing or the provider refuses, so callers can show an error instead of a false "sent".
 */
export async function sendMail(mail: Mail): Promise<void> {
  const serviceId = process.env.EMAILJS_SERVICE_ID;
  const templateId = process.env.EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.EMAILJS_PUBLIC_KEY;
  const privateKey = process.env.EMAILJS_PRIVATE_KEY;
  if (!serviceId || !templateId || !publicKey || !privateKey) {
    throw new Error("Mail is not configured: an EMAILJS_* variable is missing");
  }

  const response = await fetch(process.env.MAIL_API_URL ?? DEFAULT_API_URL, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      accessToken: privateKey,
      template_params: {
        to_email: site.email,
        subject: oneLine(mail.subject),
        message: mail.text,
        reply_to: mail.replyTo ? oneLine(mail.replyTo) : site.email,
      },
    }),
  });

  if (!response.ok) throw new Error(`Mail provider answered ${response.status}`);
}
