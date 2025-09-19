// app/api/authenticate/route.ts
import { externalAuthenticate } from "@/utils/api-calls/external";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    const result = await externalAuthenticate(email, password);

    if (!result || !result.token) {
      return NextResponse.json(
        { message: "Invalid credentials", error: true },
        { status: 401 }
      );
    }

    // Create a new response object
    const response = NextResponse.json({
      message: "Login successful",
      data: { token: result.token },
      error: false,
    });

    // Use the response's cookies to set the cookie
    response.cookies.set("session", result.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24, // 1 day
    });

    return response;
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error("Error in /api/auth/authenticate:", error.message);
    } else {
      console.error("Error in /api/auth/authenticate:", error);
    }
    return NextResponse.json(
      { message: "Internal server error", error: true },
      { status: 500 }
    );
  }
}
