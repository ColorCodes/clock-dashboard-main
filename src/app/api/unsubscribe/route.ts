import { NextResponse } from "next/server";
import { PushSubscription } from "web-push"; // Import PushSubscription type

// For demo purposes; in production, store subscriptions in a database
let subscriptions: PushSubscription[] = []; // Use PushSubscription[] for the array type

export async function POST(request: Request) {
    try {
        const subscription = await request.json();

        // Validate that the subscription object has an endpoint
        if (!subscription || !subscription.endpoint) {
            return NextResponse.json(
                { message: "Invalid subscription object." },
                { status: 400 }
            );
        }

        // Filter out the subscription with the matching endpoint
        const originalLength = subscriptions.length;
        subscriptions = subscriptions.filter(
            (sub) => sub.endpoint !== subscription.endpoint
        );

        if (subscriptions.length < originalLength) {
            return NextResponse.json(
                { message: "Unsubscribed successfully." },
                { status: 200 }
            );
        } else {
            return NextResponse.json(
                { message: "Subscription not found." },
                { status: 404 }
            );
        }
    } catch (error: unknown) {
        let errorMessage = "Unknown error";
        if (error instanceof Error) {
            errorMessage = error.message;
        }
        console.error("Unsubscribe error:", errorMessage);
        return NextResponse.json(
            { message: "Internal server error." },
            { status: 500 }
        );
    }
}
