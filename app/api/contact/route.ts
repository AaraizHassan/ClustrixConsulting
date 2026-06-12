import { NextRequest, NextResponse } from "next/server";

interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  subject: string;
  message: string;
}

export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const body: ContactFormData = await request.json();

    // Validate required fields
    if (!body.name || !body.email || !body.subject || !body.message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Get receiver email from environment variable
    const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL;

    if (!receiverEmail) {
      console.error("CONTACT_RECEIVER_EMAIL environment variable is not set");
      return NextResponse.json(
        { error: "Email configuration error" },
        { status: 500 }
      );
    }

    // Format email content (for future email service integration)
    // const emailContent = `
    // New Contact Form Submission:
    // Name: ${body.name}
    // Email: ${body.email}
    // Phone: ${body.phone || "Not provided"}
    // Company: ${body.company || "Not provided"}
    // Subject: ${body.subject}
    // Message:
    // ${body.message}
    // This message was sent from the Clustrix Consulting website contact form.
    // `;

    // Send email using fetch to a mail service
    // For now, we'll simulate a successful submission
    // In production, integrate with Resend, SendGrid, Mailgun, etc.

    console.log("Contact form submission received:", {
      name: body.name,
      email: body.email,
      subject: body.subject,
    });

    // TODO: Integrate with email service provider
    // Example using Resend API:
    /*
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "contact@clustrixconsulting.com",
        to: receiverEmail,
        subject: `New Contact Form: ${body.subject} from ${body.name}`,
        html: `<h2>New Contact Form Submission</h2><p><strong>Name:</strong> ${body.name}</p><p><strong>Email:</strong> ${body.email}</p><p><strong>Phone:</strong> ${body.phone || "Not provided"}</p><p><strong>Company:</strong> ${body.company || "Not provided"}</p><p><strong>Subject:</strong> ${body.subject}</p><p><strong>Message:</strong></p><p>${body.message}</p>`,
      }),
    });
    */

    // Return success response
    return NextResponse.json(
      {
        success: true,
        message: "Message submitted successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 }
    );
  }
}

// Handle other methods
export async function GET() {
  return NextResponse.json(
    { error: "Method not allowed" },
    { status: 405 }
  );
}
