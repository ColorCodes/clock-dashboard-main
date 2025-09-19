// components/RequestsSideBar.tsx
"use client";

import React from "react";
import PerfectScrollbar from "react-perfect-scrollbar";
import LabelSelect from "./inputs/LabelSelect";
import LabelDate from "./inputs/LabelDate";
import { FaSearch } from "react-icons/fa";
import { FiLoader } from "react-icons/fi";
import { CiClock2 } from "react-icons/ci";

// Define a Filter interface based on the expected filter properties.
interface Filter {
    requestType?: string;
    fromDate?: string;
    toDate?: string;
    requester?: string;
    status?: string;
}

interface RequestsSideBarProps {
    selectedFilter: Filter;
    setSelectedFilter: (val: Filter) => void;
    requestTypes?: string[];
    statuses?: string[];
    agents?: string[];
    loadingData: boolean;
    onButtonClick: () => void;
}

const RequestsSideBar: React.FC<RequestsSideBarProps> = ({
    selectedFilter,
    setSelectedFilter,
    statuses = [],
    agents = [],
    loadingData,
    onButtonClick,
}) => {
    return (
        <PerfectScrollbar className="relative flex h-full w-full grow ltr:-mr-3.5 ltr:pr-3.5 rtl:-ml-3.5 rtl:pl-3.5 bg-gray-50 p-4 rounded-2xl border border-gray-200 shadow-lg"
            option={{ suppressScrollX: true }}>
            <div className="flex w-full flex-col space-y-6 overflow-y-auto">
                {/* Header with Clock Icon */}
                <div className="flex items-center gap-2 mb-4">
                    <CiClock2 className="text-blue-600" size={30} />
                    <span className="text-xl font-bold text-gray-800">
                        Request Filters
                    </span>
                </div>

                <div className="flex flex-col items-center gap-4">
                    <div className="border-white-light h-px w-full border-b dark:border-[#1b2e4b]"></div>

                    {/* From Date */}
                    <div className="relative flex w-5/6 xl:w-11/12">
                        <label className="font-roboto absolute -top-2 left-2 bg-white px-1 font-extrabold text-gray-500">
                            From Date
                        </label>
                        <LabelDate
                            divClassName="flex flex-col w-full"
                            labelClassName="items-center text-gray-500 font-roboto"
                            name="fromDate"
                            labelName=""
                            value={selectedFilter.fromDate || ""}
                            setValue={(val: string) =>
                                setSelectedFilter({
                                    ...selectedFilter,
                                    fromDate: val,
                                })
                            }
                        />
                    </div>

                    {/* To Date */}
                    <div className="relative flex w-5/6 xl:w-11/12">
                        <label className="font-roboto absolute -top-2 left-2 bg-white px-1 font-extrabold text-gray-500">
                            To Date
                        </label>
                        <LabelDate
                            divClassName="flex flex-col w-full"
                            labelClassName="items-center text-gray-500 font-roboto"
                            name="toDate"
                            labelName=""
                            value={selectedFilter.toDate || ""}
                            setValue={(val: string) =>
                                setSelectedFilter({
                                    ...selectedFilter,
                                    toDate: val,
                                })
                            }
                        />
                    </div>

                    {/* Requester */}
                    <div className="relative flex w-5/6 xl:w-11/12">
                        <label className="font-roboto absolute -top-2 left-2 bg-white px-1 font-extrabold text-gray-500">
                            Requester
                        </label>
                        <LabelSelect
                            options={["", ...agents]}
                            divClassName="flex flex-col w-full"
                            labelClassName=""
                            name="requester"
                            labelName=""
                            value={selectedFilter.requester || ""}
                            setValue={(val: string) =>
                                setSelectedFilter({
                                    ...selectedFilter,
                                    requester: val,
                                })
                            }
                        />
                    </div>

                    {/* Status */}
                    <div className="relative flex w-5/6 xl:w-11/12">
                        <label className="font-roboto absolute -top-2 left-2 bg-white px-1 font-extrabold text-gray-500">
                            Status
                        </label>
                        <LabelSelect
                            options={["", ...statuses]}
                            divClassName="flex flex-col w-full"
                            labelClassName=""
                            name="status"
                            labelName=""
                            value={selectedFilter.status || ""}
                            setValue={(val: string) =>
                                setSelectedFilter({
                                    ...selectedFilter,
                                    status: val,
                                })
                            }
                        />
                    </div>
                </div>

                {/* Apply Filters Button - pinned at the bottom */}
                <div className="mt-auto relative flex w-5/6 xl:w-11/12">
                    <button
                        disabled={loadingData}
                        type="button"
                        className={`w-full p-3 rounded-md bg-blue-600 text-white font-semibold flex items-center justify-center transition duration-300 shadow-md ${
                            loadingData
                                ? "opacity-50 cursor-not-allowed"
                                : "hover:bg-blue-700"
                        }`}
                        onClick={onButtonClick}
                    >
                        {loadingData ? (
                            <>
                                <FiLoader className="shrink-0 animate-spin mr-2" />
                                Loading...
                            </>
                        ) : (
                            <>
                                <FaSearch className="shrink-0 mr-2" />
                                Apply Filters
                            </>
                        )}
                    </button>
                </div>
            </div>
        </PerfectScrollbar>
    );
};

export default RequestsSideBar;
