
import { NextRequest, NextResponse } from "next/server";
import {
    externalGetOvertimeRequest,
    externalUpdateOvertimeRequest,
    externalDeleteOvertimeRequest,
} from "@/utils/api-calls/external";

function extractIdFromUrl(request: NextRequest): string | null {
    const url = new URL(request.url);
    const segments = url.pathname.split("/");
    return segments.at(-1) || null;
}

export async function GET(request: NextRequest) {
    const id = extractIdFromUrl(request);
    if (!id || isNaN(Number(id))) {
        return NextResponse.json({ message: "Parámetro ID inválido" }, { status: 400 });
    }

    try {
        const overtimeRequest = await externalGetOvertimeRequest(Number(id));
        return NextResponse.json(overtimeRequest);
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Unknown error";
        console.error("Error al obtener:", message);
        return NextResponse.json({ message: "Error", error: message }, { status: 500 });
    }
}

export async function PUT(request: NextRequest) {
    const id = extractIdFromUrl(request);
    if (!id || isNaN(Number(id))) {
        return NextResponse.json({ message: "Parámetro ID inválido" }, { status: 400 });
    }

    try {
        const payload = await request.json();
        const updated = await externalUpdateOvertimeRequest(Number(id), payload);
        return NextResponse.json(updated);
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Unknown error";
        console.error("Error al actualizar:", message);
        return NextResponse.json({ message: "Error", error: message }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest) {
    const id = extractIdFromUrl(request);
    if (!id || isNaN(Number(id))) {
        return NextResponse.json({ message: "Parámetro ID inválido" }, { status: 400 });
    }

    try {
        const deleted = await externalDeleteOvertimeRequest(Number(id));
        return NextResponse.json(deleted);
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Unknown error";
        console.error("Error al eliminar:", message);
        return NextResponse.json({ message: "Error", error: message }, { status: 500 });
    }
}
