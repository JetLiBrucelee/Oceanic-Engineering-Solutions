import { Router } from "express";
import { Resend } from "resend";
import { SendContactMessageBody } from "@workspace/api-zod";

const router = Router();

function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY environment variable is not set.");
  return new Resend(key);
}

router.post("/contact", async (req, res) => {
  const parsed = SendContactMessageBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid input. Please check all required fields." });
  }

  const { name, email, company, phone, service, message } = parsed.data;

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #0097A9; border-bottom: 2px solid #0097A9; padding-bottom: 10px;">
        New Contact Form Submission
      </h2>
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="padding: 8px; font-weight: bold; color: #444; width: 140px;">Full Name</td>
          <td style="padding: 8px;">${name}</td>
        </tr>
        <tr style="background: #f5f5f5;">
          <td style="padding: 8px; font-weight: bold; color: #444;">Email</td>
          <td style="padding: 8px;"><a href="mailto:${email}">${email}</a></td>
        </tr>
        ${company ? `
        <tr>
          <td style="padding: 8px; font-weight: bold; color: #444;">Company</td>
          <td style="padding: 8px;">${company}</td>
        </tr>` : ""}
        ${phone ? `
        <tr style="background: #f5f5f5;">
          <td style="padding: 8px; font-weight: bold; color: #444;">Phone</td>
          <td style="padding: 8px;">${phone}</td>
        </tr>` : ""}
        ${service ? `
        <tr>
          <td style="padding: 8px; font-weight: bold; color: #444;">Service Interest</td>
          <td style="padding: 8px;">${service}</td>
        </tr>` : ""}
        <tr style="background: #f5f5f5;">
          <td style="padding: 8px; font-weight: bold; color: #444; vertical-align: top;">Message</td>
          <td style="padding: 8px; white-space: pre-wrap;">${message}</td>
        </tr>
      </table>
      <p style="color: #888; font-size: 12px; margin-top: 20px;">
        Sent via the Glacier Point Engineering contact form.
      </p>
    </div>
  `;

  try {
    const { error } = await getResend().emails.send({
      from: "Glacier Point Engineering <onboarding@resend.dev>",
      to: ["support@glacierpointengineering.online"],
      replyTo: email,
      subject: `Contact Form: ${name}${company ? ` from ${company}` : ""}`,
      html: htmlBody,
    });

    if (error) {
      console.error("Resend error:", error);
      return res.status(500).json({ error: "Failed to send message. Please try again later." });
    }

    return res.json({ success: true, message: "Your message has been sent. We will be in touch shortly." });
  } catch (err) {
    console.error("Email send error:", err);
    return res.status(500).json({ error: "An unexpected error occurred. Please try again." });
  }
});

export default router;
