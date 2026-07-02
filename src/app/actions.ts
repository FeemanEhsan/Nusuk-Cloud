"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const FROM_EMAIL = `Nusuk Cloud <noreply@${process.env.RESEND_FROM_DOMAIN || "nusukcloud.com"}>`;
const CONTACT_TO = process.env.CONTACT_TO_EMAIL || "info@nusukcloud.com";
const CAREERS_TO = process.env.CAREERS_TO_EMAIL || "info@nusukcloud.com";

/* ─── Contact Form ─────────────────────────────────────────── */

export async function submitContactForm(
  formData: FormData
): Promise<{ success: boolean; error?: string }> {
  const name = (formData.get("name") as string)?.trim();
  const company = (formData.get("company") as string)?.trim();
  const email = (formData.get("email") as string)?.trim();
  const phone = (formData.get("phone") as string)?.trim();
  const service = (formData.get("service") as string)?.trim();
  const details = (formData.get("details") as string)?.trim();

  if (!name || !email || !details) {
    return { success: false, error: "Name, email, and project details are required." };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { success: false, error: "Please provide a valid email address." };
  }

  try {
    const { data, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: [CONTACT_TO],
      replyTo: email,
      subject: `New Inquiry: ${name}${company ? ` (${company})` : ""}`,
      html: `
        <div style="font-family:system-ui,sans-serif;max-width:600px;margin:auto;background:#111;color:#f0f0f0;border-radius:12px;overflow:hidden;">
          <div style="background:linear-gradient(135deg,#D4AF37,#F5D06F);padding:24px 32px;">
            <h1 style="margin:0;color:#050505;font-size:20px;font-weight:700;">New Contact Form Submission</h1>
            <p style="margin:4px 0 0;color:#050505;opacity:0.7;font-size:13px;">Nusuk Cloud Website</p>
          </div>
          <div style="padding:32px;">
            <table style="width:100%;border-collapse:collapse;">
              <tr><td style="padding:8px 0;color:#888;font-size:13px;width:140px;">Name</td><td style="padding:8px 0;color:#f0f0f0;font-size:13px;">${name}</td></tr>
              ${company ? `<tr><td style="padding:8px 0;color:#888;font-size:13px;">Company</td><td style="padding:8px 0;color:#f0f0f0;font-size:13px;">${company}</td></tr>` : ""}
              <tr><td style="padding:8px 0;color:#888;font-size:13px;">Email</td><td style="padding:8px 0;color:#D4AF37;font-size:13px;">${email}</td></tr>
              ${phone ? `<tr><td style="padding:8px 0;color:#888;font-size:13px;">Phone</td><td style="padding:8px 0;color:#f0f0f0;font-size:13px;">${phone}</td></tr>` : ""}
              ${service ? `<tr><td style="padding:8px 0;color:#888;font-size:13px;">Service</td><td style="padding:8px 0;color:#f0f0f0;font-size:13px;">${service}</td></tr>` : ""}
            </table>
            <div style="margin-top:24px;padding:20px;background:#1a1a1a;border-radius:8px;border-left:3px solid #D4AF37;">
              <p style="margin:0 0 8px;color:#888;font-size:12px;text-transform:uppercase;letter-spacing:0.1em;">Project Details</p>
              <p style="margin:0;color:#f0f0f0;font-size:14px;line-height:1.6;">${details.replace(/\n/g, "<br/>")}</p>
            </div>
          </div>
          <div style="padding:20px 32px;border-top:1px solid #222;text-align:center;">
            <p style="margin:0;color:#555;font-size:12px;">Sent from nusukcloud.com</p>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("[Contact Form] Resend rejected the send:", JSON.stringify(error));
      return { success: false, error: "Failed to send your message. Please try again or email us directly." };
    }

    console.log("[Contact Form] Sent successfully, id:", data?.id);
    return { success: true };
  } catch (err) {
    console.error("[Contact Form] Unexpected error:", err);
    return { success: false, error: "Failed to send your message. Please try again or email us directly." };
  }
}

/* ─── Career Application ───────────────────────────────────── */

export async function submitCareerForm(
  formData: FormData
): Promise<{ success: boolean; error?: string }> {
  const fullName = (formData.get("fullName") as string)?.trim();
  const email = (formData.get("email") as string)?.trim();
  const phone = (formData.get("phone") as string)?.trim();
  const location = (formData.get("location") as string)?.trim();
  const position = (formData.get("position") as string)?.trim();
  const experience = (formData.get("experience") as string)?.trim();
  const portfolio = (formData.get("portfolio") as string)?.trim();
  const whyJoin = (formData.get("whyJoin") as string)?.trim();
  const cv = formData.get("cv") as File | null;

  if (!fullName || !email || !position) {
    return { success: false, error: "Full name, email, and position are required." };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { success: false, error: "Please provide a valid email address." };
  }

  try {
    // Handle CV attachment
    type ResendAttachment = { filename: string; content: Buffer };
    const attachments: ResendAttachment[] = [];
    if (cv && cv.size > 0) {
      if (cv.size > 10 * 1024 * 1024) {
        return { success: false, error: "CV file must be under 10 MB." };
      }
      const buffer = await cv.arrayBuffer();
      attachments.push({ filename: cv.name, content: Buffer.from(buffer) });
    }

    const { data, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: [CAREERS_TO],
      replyTo: email,
      subject: `New Application: ${fullName} — ${position}`,
      attachments,
      html: `
        <div style="font-family:system-ui,sans-serif;max-width:600px;margin:auto;background:#111;color:#f0f0f0;border-radius:12px;overflow:hidden;">
          <div style="background:linear-gradient(135deg,#D4AF37,#F5D06F);padding:24px 32px;">
            <h1 style="margin:0;color:#050505;font-size:20px;font-weight:700;">New Career Application</h1>
            <p style="margin:4px 0 0;color:#050505;opacity:0.7;font-size:13px;">Position: ${position}</p>
          </div>
          <div style="padding:32px;">
            <table style="width:100%;border-collapse:collapse;">
              <tr><td style="padding:8px 0;color:#888;font-size:13px;width:160px;">Full Name</td><td style="padding:8px 0;color:#f0f0f0;font-size:13px;">${fullName}</td></tr>
              <tr><td style="padding:8px 0;color:#888;font-size:13px;">Email</td><td style="padding:8px 0;color:#D4AF37;font-size:13px;">${email}</td></tr>
              ${phone ? `<tr><td style="padding:8px 0;color:#888;font-size:13px;">Phone</td><td style="padding:8px 0;color:#f0f0f0;font-size:13px;">${phone}</td></tr>` : ""}
              ${location ? `<tr><td style="padding:8px 0;color:#888;font-size:13px;">Location</td><td style="padding:8px 0;color:#f0f0f0;font-size:13px;">${location}</td></tr>` : ""}
              <tr><td style="padding:8px 0;color:#888;font-size:13px;">Position</td><td style="padding:8px 0;color:#D4AF37;font-size:13px;">${position}</td></tr>
              ${experience ? `<tr><td style="padding:8px 0;color:#888;font-size:13px;">Experience</td><td style="padding:8px 0;color:#f0f0f0;font-size:13px;">${experience}</td></tr>` : ""}
              ${portfolio ? `<tr><td style="padding:8px 0;color:#888;font-size:13px;">Portfolio</td><td style="padding:8px 0;color:#63B3ED;font-size:13px;"><a href="${portfolio}" style="color:#63B3ED;">${portfolio}</a></td></tr>` : ""}
            </table>
            ${whyJoin ? `
            <div style="margin-top:24px;padding:20px;background:#1a1a1a;border-radius:8px;border-left:3px solid #D4AF37;">
              <p style="margin:0 0 8px;color:#888;font-size:12px;text-transform:uppercase;letter-spacing:0.1em;">Why Nusuk Cloud?</p>
              <p style="margin:0;color:#f0f0f0;font-size:14px;line-height:1.6;">${whyJoin.replace(/\n/g, "<br/>")}</p>
            </div>
            ` : ""}
            ${attachments.length > 0 ? `<p style="margin-top:20px;color:#48BB78;font-size:13px;">✓ CV/Resume attached</p>` : `<p style="margin-top:20px;color:#888;font-size:13px;">No CV attached</p>`}
          </div>
          <div style="padding:20px 32px;border-top:1px solid #222;text-align:center;">
            <p style="margin:0;color:#555;font-size:12px;">Sent from nusukcloud.com/careers</p>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("[Career Form] Resend rejected the send:", JSON.stringify(error));
      return { success: false, error: "Failed to submit your application. Please try again." };
    }

    console.log("[Career Form] Sent successfully, id:", data?.id);
    return { success: true };
  } catch (err) {
    console.error("[Career Form] Unexpected error:", err);
    return { success: false, error: "Failed to submit your application. Please try again." };
  }
}
