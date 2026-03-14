import { NextRequest, NextResponse } from "next/server";

// In-memory subscriber tracking for the current instance
// For production persistence, integrate with an email service (Mailchimp, Brevo, etc.)
const subscribers = new Set<string>();

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Valid email is required" }, { status: 400 });
    }

    if (subscribers.has(email)) {
      return NextResponse.json({ message: "Already subscribed", success: true });
    }

    subscribers.add(email);
    console.log(`New newsletter subscriber: ${email}`);

    return NextResponse.json({ message: "Subscribed successfully", success: true });
  } catch (error) {
    console.error("Newsletter error:", error);
    return NextResponse.json({ error: "Subscription failed" }, { status: 500 });
  }
}
