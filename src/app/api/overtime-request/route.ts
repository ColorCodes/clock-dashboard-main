import {
  externalCountOvertimeRequests,
  externalCreateOvertimeRequest,
  externalListOvertimeRequests,
} from "@/utils/api-calls/external";
import { NextResponse } from "next/server";

/**
 * Handles GET requests for listing overtime requests or counting them.
 */
export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    // If the "count" parameter is present, return the count result.
    if (url.searchParams.has("count")) {
      const status = url.searchParams.get("status") ?? "";
      const count = await externalCountOvertimeRequests(
        status ? { status } : { status: "" }
      );
      return NextResponse.json(count, { status: 200 });
    }

    // Otherwise, list overtime requests filtered by status (if provided).
    const status = url.searchParams.get("status") ?? "";
    const overtimeRequests = await externalListOvertimeRequests({ status });
    return NextResponse.json(overtimeRequests, { status: 200 });
  } catch (error: unknown) {
    // Use a type guard to safely extract the error message.
    console.log("Error en GET /api/overtime-request:", error);

    let errorMessage = "Unknown error";
    if (error instanceof Error) {
      errorMessage = error.message;
    }
    console.error("Error al obtener solicitudes de horas extra:", errorMessage);
    return NextResponse.json(
      {
        message: "Error al obtener las solicitudes de horas extra",
        error: errorMessage,
      },
      { status: 500 }
    );
  }
}

/**
 * Handles POST requests to create a new overtime request.
 */
export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const newOvertimeRequest = await externalCreateOvertimeRequest(payload);
    return NextResponse.json(newOvertimeRequest, { status: 201 });
  } catch (error: unknown) {
    // Use a type guard to safely extract the error message.
    let errorMessage = "Unknown error";
    if (error instanceof Error) {
      errorMessage = error.message;
    }
    console.error("Error al crear solicitud de horas extra:", errorMessage);
    return NextResponse.json(
      {
        message: "Error al crear la solicitud de horas extra",
        error: errorMessage,
      },
      { status: 500 }
    );
  }
}
