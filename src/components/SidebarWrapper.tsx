"use client";

import React, { useState, Fragment } from "react";
import Link from "next/link";
import Image from "next/image";
import { Dialog, Transition } from "@headlessui/react";
import { usePathname } from "next/navigation";

// Icons – adjust these as needed.
import {
    AiOutlineClockCircle,
    AiOutlineDashboard,
    AiOutlineFile,
} from "react-icons/ai";

// Your logo – update the path as needed.
import logo from "/public/a-logo.png";

// Helper function to combine classes.
function classNames(...classes: string[]) {
    return classes.filter(Boolean).join(" ");
}

// Define a simple navigation item interface.
interface NavigationItem {
    id: string;
    name: string;
    href: string;
    icon: React.ElementType;
    children?: NavigationItem[];
}

// Define your navigation items with a parent folder ("Clocks").
const navigationItems: NavigationItem[] = [
    {
        id: "clocks",
        name: "Clocks",
        href: "#", // '#' indicates this is a toggling folder.
        icon: AiOutlineClockCircle,
        children: [
            {
                id: "dashboard",
                name: "Dashboard",
                href: "/dashboard",
                icon: AiOutlineDashboard,
            },
            {
                id: "requests",
                name: "Requests",
                href: "/requests",
                icon: AiOutlineFile,
            },
        ],
    },
];

function SidebarContent({ children }: { children: React.ReactNode }) {
    // Get current pathname from the App Router.
    const pathname = usePathname();
    // Hide sidebar on the login page.
    const showSidebar = pathname !== "/login";
    const [sidebarOpen, setSidebarOpen] = useState(false);
    // Track which top-level folder is expanded.
    const [activeParent, setActiveParent] = useState<string | null>(null);

    // Helper to check if a link is active.
    const isCurrentLink = (href: string) => pathname === href;

    // Toggle the active parent (for folders).
    const handleParentClick = (itemId: string, hasChildren: boolean) => {
        if (!hasChildren) {
            setActiveParent(null);
            return;
        }
        setActiveParent((prev) => (prev === itemId ? null : itemId));
    };

    // Find the active parent's item.
    const currentParentItem = navigationItems.find(
        (item) => item.id === activeParent && item.children
    );

    if (!showSidebar) {
        return (
            <div className="bg-[var(--background)] text-[var(--foreground)] min-h-full">
                {children}
            </div>
        );
    }

    return (
        <div className="overflow-x-hidden">
            {/* MOBILE SIDEBAR */}
            {/* MOBILE NAVBAR */}
            <Transition.Root show={sidebarOpen} as={Fragment}>
                <Dialog
                    as="div"
                    className="relative z-40 lg:hidden"
                    onClose={setSidebarOpen}
                >
                    <Transition.Child
                        as={Fragment}
                        enter="transition-opacity ease-linear duration-200"
                        enterFrom="opacity-0"
                        enterTo="opacity-100"
                        leave="transition-opacity ease-linear duration-200"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <div className="fixed inset-0 bg-gray-900/80" />
                    </Transition.Child>
                    <Transition.Child
                        as={Fragment}
                        enter="transition ease-in-out duration-300 transform"
                        enterFrom="-translate-y-full"
                        enterTo="translate-y-0"
                        leave="transition ease-in-out duration-300 transform"
                        leaveFrom="translate-y-0"
                        leaveTo="-translate-y-full"
                    >
                        <Dialog.Panel className="fixed top-0 left-0 right-0 bg-white p-4">
                            <div className="flex items-center justify-between">
                                <Image
                                    src={logo}
                                    alt="Logo"
                                    className="h-8 w-auto"
                                />
                                <button onClick={() => setSidebarOpen(false)}>
                                    <span className="sr-only">
                                        Close navbar
                                    </span>
                                    <svg
                                        className="h-6 w-6"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeWidth={2}
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M6 18L18 6M6 6l12 12"
                                        />
                                    </svg>
                                </button>
                            </div>
                            <nav className="mt-4 space-y-2">
                                {navigationItems.map((item) =>
                                    item.children ? (
                                        <div key={item.id}>
                                            <button
                                                onClick={() =>
                                                    handleParentClick(
                                                        item.id,
                                                        true
                                                    )
                                                }
                                                className={classNames(
                                                    activeParent === item.id
                                                        ? "bg-gray-50 text-indigo-600"
                                                        : "text-gray-700",
                                                    "flex items-center gap-2 w-full p-2 rounded-md text-sm font-semibold"
                                                )}
                                            >
                                                <item.icon
                                                    className="h-6 w-6"
                                                    aria-hidden="true"
                                                />
                                                {item.name}
                                            </button>
                                            {activeParent === item.id && (
                                                <div className="ml-6 mt-2 space-y-1">
                                                    {item.children.map(
                                                        (child) => (
                                                            <Link
                                                                key={child.id}
                                                                href={
                                                                    child.href
                                                                }
                                                                onClick={() =>
                                                                    setSidebarOpen(
                                                                        false
                                                                    )
                                                                }
                                                                className={classNames(
                                                                    isCurrentLink(
                                                                        child.href
                                                                    )
                                                                        ? "bg-gray-50 text-indigo-600"
                                                                        : "text-gray-700",
                                                                    "block p-2 rounded-md text-sm font-medium"
                                                                )}
                                                            >
                                                                <child.icon
                                                                    className="h-5 w-5 inline mr-1"
                                                                    aria-hidden="true"
                                                                />
                                                                {child.name}
                                                            </Link>
                                                        )
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    ) : (
                                        <Link
                                            key={item.id}
                                            href={item.href}
                                            onClick={() =>
                                                setSidebarOpen(false)
                                            }
                                            className={classNames(
                                                isCurrentLink(item.href)
                                                    ? "bg-gray-50 text-indigo-600"
                                                    : "text-gray-700",
                                                "flex items-center gap-2 p-2 rounded-md text-sm font-semibold"
                                            )}
                                        >
                                            <item.icon
                                                className="h-6 w-6"
                                                aria-hidden="true"
                                            />
                                            {item.name}
                                        </Link>
                                    )
                                )}
                            </nav>
                        </Dialog.Panel>
                    </Transition.Child>
                </Dialog>
            </Transition.Root>

            {/* DESKTOP SIDEBAR – LEFT COLUMN (Collapsed Icons Only) */}
            <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-20 flex-col bg-white border-r border-gray-200 z-50">
                <div className="flex flex-col flex-1 overflow-y-auto px-2 py-4">
                    <div className="flex items-center justify-center h-16 border-b">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#3073AA] p-2 shadow-md">
                            <Image
                                src="/a-white-logo.png"
                                alt="logo"
                                width={40}
                                height={40}
                            />
                        </div>
                    </div>
                    <nav className="mt-4">
                        <ul role="list" className="flex flex-col items-center">
                            {navigationItems.map((item) => (
                                <li key={item.id} className="relative">
                                    {item.href === "#" ? (
                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleParentClick(item.id, true)
                                            }
                                            className={classNames(
                                                activeParent === item.id
                                                    ? "bg-gray-50 text-indigo-600"
                                                    : "text-gray-700 hover:bg-gray-50 hover:text-indigo-600",
                                                "group flex items-center justify-center p-3 rounded-md"
                                            )}
                                        >
                                            <item.icon
                                                className="h-6 w-6"
                                                aria-hidden="true"
                                            />
                                        </button>
                                    ) : (
                                        <Link
                                            href={item.href}
                                            onClick={() =>
                                                setActiveParent(null)
                                            }
                                            className={classNames(
                                                isCurrentLink(item.href)
                                                    ? "bg-gray-50 text-indigo-600"
                                                    : "text-gray-700 hover:bg-gray-50 hover:text-indigo-600",
                                                "group flex items-center justify-center p-3 rounded-md relative"
                                            )}
                                        >
                                            <item.icon
                                                className="h-6 w-6"
                                                aria-hidden="true"
                                            />
                                        </Link>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>
            </div>

            {/* DESKTOP SIDEBAR – EXTRA COLUMN (Sub-links) */}
            <div
                className={`hidden lg:block lg:absolute lg:top-0 lg:left-20 lg:h-full transition-all duration-300 overflow-hidden z-40 border-r border-gray-200 bg-white ${
                    activeParent ? "w-72" : "w-0"
                }`}
            >
                {activeParent &&
                    currentParentItem &&
                    currentParentItem.children && (
                        <div className="w-full h-full">
                            <div className="flex items-center justify-between h-16 border-b px-4">
                                <h2 className="text-xl font-semibold text-gray-900">
                                    {currentParentItem.name}
                                </h2>
                                <button
                                    onClick={() => setActiveParent(null)}
                                    className="p-2 cursor-pointer hover:bg-gray-100 hover:text-gray-900 border border-rounded-2xl border-transparent"
                                >
                                    <svg
                                        className="h-6 w-6 "
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeWidth={2}
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M6 18L18 6M6 6l12 12"
                                        />
                                    </svg>
                                </button>
                            </div>
                            <nav className="mt-4 px-4">
                                <ul role="list" className="space-y-1">
                                    {currentParentItem.children.map((child) => (
                                        <li key={child.id}>
                                            <Link
                                                href={child.href}
                                                onClick={() =>
                                                    setActiveParent(null)
                                                }
                                                className={classNames(
                                                    isCurrentLink(child.href)
                                                        ? "bg-gray-50 text-indigo-600"
                                                        : "text-gray-700 hover:bg-gray-50 hover:text-indigo-600",
                                                    "group flex gap-x-3 rounded-md p-2 text-sm font-semibold"
                                                )}
                                            >
                                                <child.icon
                                                    className="h-6 w-6 shrink-0"
                                                    aria-hidden="true"
                                                />
                                                {child.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        </div>
                    )}
            </div>

            {/* MAIN CONTENT AREA */}
            <div
                className={`flex flex-col min-h-screen transition-all ${
                    activeParent ? "lg:ml-92" : "lg:ml-20"
                }`}
            >
                {/* MOBILE TOP BAR */}
                <div className="lg:hidden bg-white shadow-sm h-16 flex items-center px-4">
                    <button
                        type="button"
                        onClick={() => setSidebarOpen(true)}
                        className="text-gray-700 hover:text-gray-900"
                    >
                        <span className="sr-only">Open sidebar</span>
                        <svg
                            className="h-8 w-8"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        </svg>
                    </button>
                    <div className="flex-1 text-center font-semibold">
                        My App
                    </div>
                </div>
                <main className="flex-1 bg-gray-50">{children}</main>
            </div>
        </div>
    );
}

export default function SidebarWrapper({
    children,
}: {
    children: React.ReactNode;
}) {
    return <SidebarContent>{children}</SidebarContent>;
}
