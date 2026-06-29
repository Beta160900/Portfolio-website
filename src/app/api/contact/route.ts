import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const { name, email, message } = await req.json();

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json({ error: "All fields are required." }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: "beta010js@gmail.com",
      replyTo: email,
      subject: `[Portfolio] Message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `
        <div style="font-family:monospace;background:#07071a;color:#e8e8e8;padding:24px;border:2px solid #1e1e4a">
          <p style="color:#00d4ff;font-size:12px;margin:0 0 16px">NEW PORTFOLIO MESSAGE</p>
          <p style="margin:0 0 8px"><strong style="color:#ffd700">FROM:</strong> ${name}</p>
          <p style="margin:0 0 16px"><strong style="color:#ffd700">EMAIL:</strong> <a href="mailto:${email}" style="color:#00d4ff">${email}</a></p>
          <hr style="border-color:#1e1e4a;margin:16px 0"/>
          <p style="white-space:pre-wrap;color:#ccc">${message}</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("Contact form error:", msg);
    if (msg.includes("Invalid login") || msg.includes("Username and Password")) {
      return NextResponse.json({ error: "Email credentials not configured. Check EMAIL_PASS in .env.local." }, { status: 500 });
    }
    return NextResponse.json({ error: "Failed to send message. Please try again." }, { status: 500 });
  }
}
