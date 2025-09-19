// app/api/subscribe/route.ts
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    // Parse the subscription JSON from the request.
    const subscription = await request.json();
    // Get the backend URL from environment variables.
    const backendUrl =
      process.env.CALIFORNIA_CLOCK_BACKEND_URL || "http://localhost:8080";

    // Forward the subscription to the Go backend endpoint.
    const res = await fetch(`${backendUrl}/timeclock/subscriptions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(subscription),
    });
    console.log("Subscription POST response status:", res);

    if (!res.ok) {
      const errMsg = await res.text();
      return NextResponse.json(
        { message: "Failed to store subscription", error: errMsg },
        { status: res.status }
      );
    }

    return NextResponse.json(
      { message: "Subscription added." },
      { status: 201 }
    );
  } catch (error: unknown) {
    let errorMessage = "Unknown error";
    if (error instanceof Error) {
      errorMessage = error.message;
    }
    console.error("Error in subscription POST:", errorMessage);
    return NextResponse.json(
      {
        message: "Error occurred while processing the subscription",
        error: errorMessage,
      },
      { status: 500 }
    );
  }
}
