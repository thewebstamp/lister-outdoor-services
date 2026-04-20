import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, email, service, city, message } = body;

    // Basic validation
    if (!name || !phone || !service) {
      return NextResponse.json(
        { error: "Name, phone, and service are required." },
        { status: 400 }
      );
    }

    // ── Nodemailer transporter ──────────────────────────────────────────────
    // Uses environment variables — see .env.local.example
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === "true", // true for port 465
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // ── Email to Howard's ───────────────────────────────────────────────────
    const ownerMailOptions = {
      from: `"Howard's Website" <${process.env.SMTP_USER}>`,
      to: process.env.OWNER_EMAIL || "shawn@howardslandscape.net",
      replyTo: email || undefined,
      subject: `🌿 New Quote Request — ${service}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8" />
            <style>
              body { font-family: Georgia, serif; background: #f5f0e8; margin: 0; padding: 0; }
              .wrapper { max-width: 600px; margin: 0 auto; background: #fff; }
              .header { background: #0d2818; padding: 32px 40px; }
              .header h1 { color: #c9a84c; margin: 0; font-size: 22px; letter-spacing: 0.02em; }
              .header p { color: rgba(245,240,232,0.6); margin: 4px 0 0; font-size: 13px; }
              .body { padding: 36px 40px; }
              .label { font-size: 11px; font-family: sans-serif; text-transform: uppercase;
                       letter-spacing: 0.12em; color: #888; margin-bottom: 4px; }
              .value { font-size: 16px; color: #1a1a1a; margin-bottom: 20px; font-weight: 500; }
              .message-box { background: #f5f0e8; border-left: 3px solid #c9a84c;
                             padding: 16px 20px; border-radius: 2px; margin-top: 8px; }
              .message-box p { margin: 0; font-size: 14px; color: #333; line-height: 1.6; }
              .footer { background: #0d2818; padding: 20px 40px; text-align: center; }
              .footer p { color: rgba(245,240,232,0.4); font-size: 11px; margin: 0;
                          font-family: sans-serif; }
              .cta { display: inline-block; margin-top: 24px; padding: 12px 28px;
                     background: #c9a84c; color: #0d2818; text-decoration: none;
                     font-family: sans-serif; font-size: 13px; font-weight: 700;
                     letter-spacing: 0.08em; border-radius: 2px; }
            </style>
          </head>
          <body>
            <div class="wrapper">
              <div class="header">
                <h1>New Quote Request</h1>
                <p>Submitted via howardslandscape.net</p>
              </div>
              <div class="body">
                <div class="label">Name</div>
                <div class="value">${name}</div>

                <div class="label">Phone / Text</div>
                <div class="value"><a href="tel:${phone.replace(/\D/g, "")}" style="color:#0d2818">${phone}</a></div>

                ${email ? `<div class="label">Email</div><div class="value"><a href="mailto:${email}" style="color:#0d2818">${email}</a></div>` : ""}

                <div class="label">Service Requested</div>
                <div class="value" style="color:#163320">${service}</div>

                ${city ? `<div class="label">Location / City</div><div class="value">${city}</div>` : ""}

                ${
                  message
                    ? `<div class="label">Additional Details</div>
                       <div class="message-box"><p>${message.replace(/\n/g, "<br>")}</p></div>`
                    : ""
                }

                <a href="tel:${phone.replace(/\D/g, "")}" class="cta">
                  Call ${name.split(" ")[0]} Back
                </a>
              </div>
              <div class="footer">
                <p>Howard's Lawn Care & Landscaping · Tuscumbia, AL · 256-856-2558</p>
              </div>
            </div>
          </body>
        </html>
      `,
    };

    // ── Confirmation email to customer ──────────────────────────────────────
    const customerMailOptions = email
      ? {
          from: `"Howard's Lawn Care & Landscaping" <${process.env.SMTP_USER}>`,
          to: email,
          subject: "We received your estimate request! 🌿",
          html: `
            <!DOCTYPE html>
            <html>
              <head>
                <meta charset="utf-8" />
                <style>
                  body { font-family: Georgia, serif; background: #f5f0e8; margin: 0; padding: 0; }
                  .wrapper { max-width: 600px; margin: 0 auto; background: #fff; }
                  .header { background: #0d2818; padding: 32px 40px; }
                  .header h1 { color: #c9a84c; margin: 0; font-size: 22px; }
                  .body { padding: 36px 40px; color: #333; font-size: 15px; line-height: 1.7; }
                  .highlight { color: #0d2818; font-weight: 600; }
                  .footer { background: #0d2818; padding: 20px 40px; text-align: center; }
                  .footer p { color: rgba(245,240,232,0.5); font-size: 11px; margin: 4px 0;
                              font-family: sans-serif; }
                </style>
              </head>
              <body>
                <div class="wrapper">
                  <div class="header">
                    <h1>Thanks, ${name.split(" ")[0]}!</h1>
                  </div>
                  <div class="body">
                    <p>We got your request for <span class="highlight">${service}</span> and we'll be in touch shortly to schedule your <strong>free estimate</strong>.</p>
                    <p>In the meantime, feel free to call or text us directly:</p>
                    <p style="font-size:20px;font-weight:700;color:#0d2818">
                      <a href="tel:2568562558" style="color:#0d2818;text-decoration:none">256-856-2558</a>
                    </p>
                    <p style="color:#888;font-size:13px">— Shawn Howard &amp; the Howard's Lawn Care Team</p>
                  </div>
                  <div class="footer">
                    <p>Howard's Lawn Care & Landscaping</p>
                    <p>Tuscumbia, AL · Serving Northwest Alabama</p>
                  </div>
                </div>
              </body>
            </html>
          `,
        }
      : null;

    // ── Send emails ─────────────────────────────────────────────────────────
    await transporter.sendMail(ownerMailOptions);
    if (customerMailOptions) {
      await transporter.sendMail(customerMailOptions);
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json(
      { error: "Failed to send message. Please call us directly." },
      { status: 500 }
    );
  }
}