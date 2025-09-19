import { PushSubscription } from "web-push"; // Import PushSubscription type

const subscriptions: PushSubscription[] = []; // Use PushSubscription[] for the array type

export function addSubscription(subscription: PushSubscription) {
    // Use PushSubscription type for the parameter
    subscriptions.push(subscription);
}

export function getSubscriptions() {
    return subscriptions;
}
