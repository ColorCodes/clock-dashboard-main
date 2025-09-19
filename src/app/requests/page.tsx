"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import RequestsSideBar from "../../components/RequestSidebar";
import RequestsTable, { HeaderItem } from "../../components/RequestTable";
import PushToggle from "../../components/PushToggle";
import { internalListOvertimeRequests } from "@/utils/api-calls/internal";
import { internalUpdateOvertimeRequest } from "@/utils/api-calls/internal";
import ConfirmDualActionModal from "../../components/modal/ConfirmDualActionModal";

// Define the structure for the filter object
interface Filter {
    status?: string;
}

// Define the structure for an overtime request.
// Adjust the fields as necessary.
export interface OvertimeRequest {
    id: number;
    ad_username: string;
    created_at: string;
    status: string;
    reason: string;
    overtime_hours: number;
}

export default function RequestsPage() {
    // Use a specific type for the filter state.
    const [selectedFilter, setSelectedFilter] = useState<Filter>({});
    const requestTypes = ["Type A", "Type B", "Type C"];
    const statuses = ["Pending", "Approved", "Rejected"];

    // Use the OvertimeRequest interface for the data.
    const [data, setData] = useState<OvertimeRequest[]>([]);
    const [loadingData, setLoadingData] = useState<boolean>(false);

    // Modal state.
    const [modalOpen, setModalOpen] = useState<boolean>(false);
    const [selectedId, setSelectedId] = useState<number | null>(null);

    // Determine the selected request object for the modal message.
    const selectedRequest = data.find((req) => req.id === selectedId);

    // Fetch overtime requests using useCallback to include it in the dependency array safely.
    const fetchOvertimeRequests = useCallback(async () => {
        try {
            setLoadingData(true);
            const status = selectedFilter.status || "";
            const overtimeRequests = await internalListOvertimeRequests(status);
            // Assuming overtimeRequests.data is of type OvertimeRequest[]
            setData(overtimeRequests.data || []);
        } catch (error: unknown) {
            let errorMessage = "Unknown error";
            if (error instanceof Error) {
                errorMessage = error.message;
            }
            console.error("Error fetching overtime requests:", errorMessage);
        } finally {
            setLoadingData(false);
        }
    }, [selectedFilter]);

    useEffect(() => {
        fetchOvertimeRequests();
    }, [fetchOvertimeRequests]);

    // Called when filters are applied.
    const handleApplyFilters = () => {
        fetchOvertimeRequests();
    };

    // Open and close modal functions.
    const openModal = (id: number) => {
        setSelectedId(id);
        setModalOpen(true);
    };

    const closeModal = () => {
        setModalOpen(false);
        setSelectedId(null);
    };

    // Action to update a request to "Denied".
    const handleActionOne = async () => {
        if (selectedId !== null) {
            try {
                await internalUpdateOvertimeRequest(selectedId, {
                    status: "denied",
                });
                closeModal();
                fetchOvertimeRequests();
            } catch (error: unknown) {
                let errorMessage = "Unknown error";
                if (error instanceof Error) {
                    errorMessage = error.message;
                }
                console.error(
                    "Error updating request to Denied:",
                    errorMessage
                );
            }
        }
    };

    // Action to update a request to "Approved".
    const handleActionTwo = async () => {
        if (selectedId !== null) {
            try {
                await internalUpdateOvertimeRequest(selectedId, {
                    status: "approved",
                });
                closeModal();
                fetchOvertimeRequests();
            } catch (error: unknown) {
                let errorMessage = "Unknown error";
                if (error instanceof Error) {
                    errorMessage = error.message;
                }
                console.error(
                    "Error updating request to Approved:",
                    errorMessage
                );
            }
        }
    };

    // Extended header configuration for the table.
    // The row type is now OvertimeRequest, so we can safely type the condition.
    const extendedHeaderConfig: HeaderItem[] = [
        { Header: "ID", accessor: "id" },
        { Header: "Requester", accessor: "ad_username" },
        { Header: "Date", accessor: "created_at" },
        { Header: "Status", accessor: "status" },
        {
            Header: "Answer",
            accessor: "id",
            Type: "button",
            func: openModal,
            condition: (row: OvertimeRequest) => row.status === "Pending",
        },
    ];

    return (
        <>
            <ConfirmDualActionModal
                open={modalOpen}
                onActionOne={handleActionOne}
                onActionTwo={handleActionTwo}
                onClose={closeModal}
                title="Choose an Action"
                message={
                    selectedRequest
                        ? `Reason: ${selectedRequest.reason}. \nOvertime Hours: ${selectedRequest.overtime_hours}`
                        : ""
                }
                actionOneText="Reject"
                actionTwoText="Approve"
            />
            <div className="min-h-screen bg-gray-50 flex">
                <aside className="w-1/4 p-6">
                    <RequestsSideBar
                        selectedFilter={selectedFilter}
                        setSelectedFilter={setSelectedFilter}
                        requestTypes={requestTypes}
                        statuses={statuses}
                        loadingData={loadingData}
                        onButtonClick={handleApplyFilters}
                    />
                </aside>
                <main className="flex flex-col h-screen p-6 flex-1">
                    <div className="flex-none flex items-center justify-between mb-6">
                        <div className="flex items-center space-x-4">
                            <h1 className="text-2xl font-bold text-gray-900">
                                Requests
                            </h1>
                            <PushToggle />
                        </div>
                        <Link
                            href="/"
                            className="text-blue-600 hover:underline"
                        >
                            Dashboard
                        </Link>
                    </div>
                    <div className="flex-1 overflow-y-auto shadow-md border border-gray-300 p-2 rounded-2xl">
                        <RequestsTable
                            data={data}
                            headerConfig={extendedHeaderConfig}
                        />
                    </div>
                </main>
            </div>
        </>
    );
}
