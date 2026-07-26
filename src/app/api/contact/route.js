// src/app/api/contact/route.js
// Minimal contact-form endpoint. Right now it just validates input and logs it.
// To actually deliver emails, wire in a provider such as Resend (recommended,
// free tier available) — see SETUP.md for a 5-minute walkthrough.

import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { name, email, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are all required." },
        { status: 400 }
      );
    }

    // TODO: send an email here, e.g. with Resend:
    //
    // import { Resend } from "resend";
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: "portfolio@yourdomain.com",
    //   to: "stuthi.mullunja@gmail.com",
    //   subject: `Portfolio message from ${name}`,
    //   text: `From: ${name} <${email}>\n\n${message}`,
    // });

    console.log("New portfolio contact message:", { name, email, message });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    return NextResponse.json(
      { error: "Could not process the message." },
      { status: 500 }
    );
  }
}
