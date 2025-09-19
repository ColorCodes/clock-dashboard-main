"use client";

import React, { useEffect, useState } from "react";

interface NotificationData {
  id: number;
  title: string;
  body: string;
}

const InAppNotification: React.FC = () => {
  const [notifications, setNotifications] = useState<NotificationData[]>([]);

  useEffect(() => {
    console.log(
      "InAppNotification mounted, setting up SW message listener and registering SW."
    );

    // Register the service worker if supported
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .then((registration) => {
          console.log("Service Worker registered:", registration);
        })
        .catch((error) => {
          console.error("Service Worker registration failed:", error);
        });
    } else {
      console.warn("Service workers are not supported in this browser.");
    }

    // Handler for messages from the service worker.
    const messageHandler = (event: MessageEvent) => {
      console.log("Message event received in InAppNotification:", event);
      if (event.data?.type === "PUSH_NOTIFICATION") {
        console.log("Received push notification:", event.data);
        const newNotification: NotificationData = {
          id: Date.now(),
          title: event.data.title,
          body: event.data.body,
        };

        setNotifications((prev) => [...prev, newNotification]);

        setTimeout(() => {
          setNotifications((prev) =>
            prev.filter((n) => n.id !== newNotification.id)
          );
        }, 5000);
      }
    };

    navigator.serviceWorker?.addEventListener("message", messageHandler);

    return () => {
      navigator.serviceWorker?.removeEventListener("message", messageHandler);
    };
  }, []);

  if (notifications.length === 0) {
    return null;
  }

  return (
    <div
      style={{
        position: "fixed",
        bottom: 20,
        right: 20,
        zIndex: 1000,
      }}
    >
      {notifications.map((notification) => (
        <div
          key={notification.id}
          style={{
            background: "#333",
            color: "#fff",
            padding: "1rem",
            borderRadius: "4px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
            marginBottom: "10px",
          }}
        >
          <strong>{notification.title}</strong>
          <p>{notification.body}</p>
        </div>
      ))}
    </div>
  );
};

export default InAppNotification;
