"use client";
import React, { useState, useEffect } from "react";

export default function DashboardPlaceholder() {
    const [wsStatus, setWsStatus] = useState("Connecting");
    const [messages, setMessages] = useState<string[]>([]);

    useEffect(() => {
        // Create a new WebSocket connection to the server.
        const ws = new WebSocket(
            process.env.NEXT_PUBLIC_BACKEND_WS_URL || "ws://localhost:4001/ws"
        );

        ws.onopen = () => {
            console.log("Connected to WebSocket server!");
            setWsStatus("Connected");
        };

        ws.onmessage = (event) => {
            console.log("Message received:", event.data);
            setMessages((prev) => [...prev, event.data]);
        };

        ws.onerror = (event) => {
            console.error("WebSocket error:", event);
            setWsStatus("Error");
        };

        ws.onclose = (event) => {
            console.log("WebSocket closed:", event);
            setWsStatus("Closed");
        };

        // Clean up on unmount.
        return () => {
            ws.close();
        };
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <h1 className="text-3xl font-bold mb-6 text-gray-900">
                WebSocket Status: {wsStatus}
            </h1>
            <h2 className="text-xl font-semibold mb-4">Messages:</h2>
            <div className="bg-white p-4 rounded-md shadow overflow-y-auto h-48">
                {messages.length === 0 ? (
                    <p>No messages yet.</p>
                ) : (
                    messages.map((msg, index) => (
                        <div
                            key={index}
                            className="border-b border-gray-200 py-1"
                        >
                            {msg}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
