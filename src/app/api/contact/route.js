// src/app/api/contact/route.js
// Sends a real email to you whenever someone submits the contact form,
// using Resend (https://resend.com).

import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request) {
  try {
    const { name, email, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are all required." },
        { status: 400 }
      );
    }

    await resend.emails.send({
      // Must be "onboarding@resend.dev" until you verify your own domain in Resend.
      from: "Portfolio Contact Form <onboarding@resend.dev>",
      to: "stuthi.mullunja@gmail.com",
      replyTo: email,
      subject: `New portfolio message from ${name}`,
      text: `From: ${name} (${email})\n\n${message}`,
    });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json(
      { error: "Could not send the message." },
      { status: 500 }
    );
  }
}