"use client";

import { useState, useEffect } from "react";
import { Switch } from "@headlessui/react";
import { subscribePush } from "../utils/api-calls/internal";

export default function PushToggle() {
  const [enabled, setEnabled] = useState(false);
  const [loading, setLoading] = useState(false);

  // On mount, check if a push subscription already exists.
  useEffect(() => {
    async function checkSubscription() {
      try {
        const registration = await navigator.serviceWorker.ready;
        const subscription = await registration.pushManager.getSubscription();
        setEnabled(subscription !== null);
      } catch (error) {
        console.error("Error checking subscription:", error);
      }
    }
    checkSubscription();
  }, []);

  // Handle toggling the subscription state.
  const handleToggle = async (newValue: boolean) => {
    setLoading(true);
    try {
      console.log("handleToggle called with newValue:", newValue);
      const registration = await navigator.serviceWorker.ready;
      console.log("Service Worker registration:", registration);

      if (newValue) {
        // Subscribe for push notifications.
        console.log("subscribe for push notifications");

        const subscription = await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: urlBase64ToUint8Array(
            process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY || ""
          ),
        });

        // Forward the subscription to your backend.
        await subscribePush(subscription);

        setEnabled(true);
      } else {
        // Unsubscribe if a subscription exists.
        const subscription = await registration.pushManager.getSubscription();
        if (subscription) {
          await subscription.unsubscribe();
        }
        setEnabled(false);
      }
    } catch (error) {
      console.error("Error toggling subscription:", error);
    }
    setLoading(false);
  };

  // Helper: Convert a base64 public key to Uint8Array.
  function urlBase64ToUint8Array(base64String: string): Uint8Array {
    const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
    const base64 = (base64String + padding)
      .replace(/-/g, "+")
      .replace(/_/g, "/");
    const rawData = atob(base64);
    const outputArray = new Uint8Array(rawData.length);
    for (let i = 0; i < rawData.length; ++i) {
      outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
  }

  return (
    <div className="flex items-center space-x-4">
      <Switch
        checked={enabled}
        onChange={handleToggle}
        className={`group relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2 ${
          enabled ? "bg-indigo-600" : "bg-gray-200"
        }`}
      >
        <span className="sr-only">Subscribe to push notifications</span>
        <span
          className={`pointer-events-none relative inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition duration-200 ease-in-out ${
            enabled ? "translate-x-5" : "translate-x-0"
          }`}
        ></span>
      </Switch>
      <p className="text-sm">
        {loading ? "Processing..." : enabled ? "Subscribed" : "Not Subscribed"}
      </p>
    </div>
  );
}
