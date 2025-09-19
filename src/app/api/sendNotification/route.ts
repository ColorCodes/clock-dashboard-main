import { NextResponse } from "next/server";
import webpush from "web-push";
import { getSubscriptions } from "../../../../lib/subscriptions";

export async function POST() {
    const VAPID_PUBLIC_KEY = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
    const VAPID_PRIVATE_KEY = process.env.VAPID_PRIVATE_KEY;

    if (!VAPID_PUBLIC_KEY || !VAPID_PRIVATE_KEY) {
        console.warn("⚠️ VAPID keys are not defined. Push notification disabled.");
        return NextResponse.json(
            { message: "VAPID keys not configured on server." },
            { status: 500 }
        );
    }

    // Configura webpush solo si las llaves existen
    webpush.setVapidDetails(
        "mailto:your-email@example.com",
        VAPID_PUBLIC_KEY,
        VAPID_PRIVATE_KEY
    );

    try {
        const subscriptions = getSubscriptions();

        if (!subscriptions.length) {
            return NextResponse.json(
                { message: "No active subscriptions." },
                { status: 200 }
            );
        }

        const payload = JSON.stringify({
            title: "Push Notification",
            body: "This notification is triggered by the endpoint.",
        });

        const sendPromises = subscriptions.map((subscription) =>
            webpush.sendNotification(subscription, payload).catch((err) => {
                console.error("Push error:", err);
            })
        );

        await Promise.all(sendPromises);

        return NextResponse.json({
            message: "Notifications triggered successfully.",
        });
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Unknown error";
        console.error("Error triggering notifications:", message);
        return NextResponse.json(
            { message: "Failed to trigger notifications.", error: message },
            { status: 500 }
        );
    }
}
