self.addEventListener("push", (event) => {
    console.log("Push event received:", event);
    const data = event.data ? event.data.json() : {};
    const title = data.title || "New Overtime Notification";
    const body = data.body || "Someone has requested overtime.";
    const options = { body: body };

    event.waitUntil(
        self.clients
            .matchAll({ type: "window", includeUncontrolled: true })
            .then((clientList) => {
                console.log("Found clients:", clientList);
                let clientIsVisible = false;
                clientList.forEach((client) => {
                    console.log(
                        "Client visibilityState:",
                        client.visibilityState
                    );
                    if (client.visibilityState === "visible") {
                        clientIsVisible = true;
                        client.postMessage({
                            type: "PUSH_NOTIFICATION",
                            title: title,
                            body: body,
                        });
                    }
                });
                if (!clientIsVisible) {
                    console.log(
                        "No visible clients, showing system notification."
                    );
                    return self.registration.showNotification(title, options);
                }
            })
            .catch((err) => console.error("Error in push event handler:", err))
    );
});
