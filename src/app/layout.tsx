// app/layout.tsx
import InAppNotification from "../components/InAppNotification";
import SidebarWrapper from "../components/SidebarWrapper";
import "./globals.css";

export const metadata = {
    title: "Clock requests",
    description: "An example PWA using Next.js",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className="h-full">
            <head>{/* meta tags, etc. */}</head>
            <body className="bg-[var(--background)] text-[var(--foreground)] min-h-screen">
                <SidebarWrapper>{children}</SidebarWrapper>
                <InAppNotification />
            </body>
        </html>
    );
}
