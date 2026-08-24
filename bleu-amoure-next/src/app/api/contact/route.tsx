import { NextResponse } from "next/server";

function clean(value: unknown) {
  return typeof value === "string"
    ? value.trim()
    : "";
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function POST(
  request: Request,
) {
  try {
    const body = await request.json();

    const website = clean(body.website);

    if (website) {
      return NextResponse.json({
        success: true,
      });
    }

    const name = clean(body.name);
    const email = clean(body.email);
    const subject = clean(body.subject);
    const message = clean(body.message);

    if (name.length < 2) {
      return NextResponse.json(
        {
          success: false,
          error: "Name is required.",
        },
        { status: 400 },
      );
    }

    if (
      !email ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Valid email required.",
        },
        { status: 400 },
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        {
          success: false,
          error: "Message is too short.",
        },
        { status: 400 },
      );
    }

    if (message.length > 5000) {
      return NextResponse.json(
        {
          success: false,
          error: "Message is too long.",
        },
        { status: 400 },
      );
    }

    const apiKey =
      process.env.RESEND_API_KEY;

    const receiver =
      process.env.CONTACT_RECEIVER;

    if (!apiKey || !receiver) {
      console.log({
        type: "contact",
        name,
        email,
        subject,
        message,
      });

      return NextResponse.json({
        success: true,
      });
    }

    const response = await fetch(
      "https://api.resend.com/emails",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from:
            process.env.CONTACT_FROM ||
            "Bleu Amoure <onboarding@resend.dev>",
          to: [receiver],
          reply_to: email,
          subject:
            `Contact Form${subject ? ` — ${subject}` : ""}`,
          html: `
            <h2>Contact Form</h2>
            <p><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p><strong>Subject:</strong> ${escapeHtml(subject || "Not specified")}</p>
            <p><strong>Message:</strong></p>
            <p>${escapeHtml(message).replaceAll("\n", "<br />")}</p>
          `,
        }),
      },
    );

    if (!response.ok) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Unable to send message. Please try again later.",
        },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        error:
          "Unable to send message. Please try again later.",
      },
      { status: 500 },
    );
  }
}