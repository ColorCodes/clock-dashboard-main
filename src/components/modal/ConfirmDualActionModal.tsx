"use client";

import React from "react";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { FiX } from "react-icons/fi";
import { MdOutlineEdit } from "react-icons/md";

export default function ConfirmDualActionModal({
    open,
    onActionOne,
    onActionTwo,
    onClose,
    title = "Please Confirm",
    message = "Please choose an action.",
    icon,
    iconBgClassName,
    iconColorClassName,
    actionOneText = "Action One",
    actionTwoText = "Action Two",
}: ConfirmDualActionModalProps) {
    // Render a provided icon, or fallback to a default alert icon.
    const renderedIcon = React.isValidElement(icon) ? (
        React.cloneElement(icon as React.ReactElement<{ className?: string }>, {
            className: `${
                (icon as React.ReactElement<{ className?: string }>).props
                    .className || ""
            } ${iconColorClassName || ""}`.trim(),
        })
    ) : (
        <MdOutlineEdit
            className={`h-8 w-8 ${iconColorClassName || "text-blue-600"}`}
            aria-hidden="true"
        />
    );

    return (
        <Dialog open={open} onClose={onClose} className="relative z-10">
            {/* Backdrop */}
            <div className="fixed inset-0 bg-gray-500/75 transition-opacity" />

            <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
                <div className="flex min-h-full items-center justify-center p-4 text-center">
                    <DialogPanel className="relative transform overflow-hidden rounded-lg bg-white p-6 text-left shadow-xl transition-all max-w-lg w-full">
                        {/* "X" button in the top right to cancel the modal */}
                        <button
                            onClick={onClose}
                            className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 cursor-pointer"
                            aria-label="Close modal"
                        >
                            <FiX className="h-6 w-6" />
                        </button>

                        <div className="flex flex-col items-center w-full">
                            <div className="w-full flex items-center justify-center p-4">
                                <div
                                    className={`mx-auto flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full ${
                                        iconBgClassName || "bg-blue-100"
                                    }`}
                                >
                                    {renderedIcon}
                                </div>
                            </div>
                            <div className="mt-3 text-center">
                                <DialogTitle
                                    as="h3"
                                    className="text-lg font-medium leading-6 text-gray-900"
                                >
                                    {title}
                                </DialogTitle>
                                <div className="mt-2">
                                    <p className="text-sm text-gray-500">
                                        {message}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-5 flex flex-col sm:flex-row sm:justify-center sm:gap-4">
                            <button
                                onClick={onActionOne}
                                className="inline-flex w-full justify-center rounded-md bg-white border border-red-600 px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 focus:outline-none cursor-pointer"
                            >
                                {actionOneText}
                            </button>
                            <button
                                onClick={onActionTwo}
                                className="mt-3 inline-flex w-full justify-center rounded-md bg-white border border-green-600 px-3 py-2 text-sm font-semibold text-green-600 hover:bg-green-50 focus:outline-none sm:mt-0 cursor-pointer"
                            >
                                {actionTwoText}
                            </button>
                        </div>
                    </DialogPanel>
                </div>
            </div>
        </Dialog>
    );
}
