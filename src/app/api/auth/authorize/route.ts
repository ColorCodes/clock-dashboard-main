// app/api/authorize/route.ts
import { NextRequest, NextResponse } from "next/server";
import { hasClockOvertimePermission } from "@/utils/functions/responses";
import { externalAuthorize } from "@/utils/api-calls/external";

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get("authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return NextResponse.json(
      { message: "Missing or invalid Authorization header" },
      { status: 400 }
    );
  }
  console.log(
    "Authorization header is valid, proceeding with token extraction"
  );

  const token = authHeader.replace("Bearer ", "");

  try {
    const result = await externalAuthorize(token);

    const hasPermission = hasClockOvertimePermission(result);

    return NextResponse.json({
      authorized: hasPermission,
      original: result,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Error in /api/authorize:", message);
    return NextResponse.json(
      { message: "Error", error: message },
      { status: 500 }
    );
  }
}
