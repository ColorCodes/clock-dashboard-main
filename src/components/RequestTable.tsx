"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */

import React, { useEffect, useState } from "react";
import {
    MdOutlineLastPage,
    MdOutlineFirstPage,
    MdKeyboardArrowLeft,
    MdKeyboardArrowRight,
} from "react-icons/md";
import { ExportToExcel, getHeaders } from "../utils/functions/components";
import LabelFilter from "./inputs/LabelFilter";

// Generic header configuration type.
// - T represents the type of each row of data.
export interface HeaderItem<T = any> {
    Header: string;
    accessor: keyof T;
    Type?: "text" | "button";
    headerClasses?: string;
    cellClasses?: string;
    conditionalCellClasses?: string;
    func?: (value: T[keyof T]) => void;
    condition?: ((row: T) => boolean) | keyof T;
}

interface RowClass {
    rowIndex: number;
    colIndex: number;
    className: string;
}

export interface TableProps<T extends Record<string, unknown>> {
    data: T[];
    headerConfig?: HeaderItem<T>[];
    expanded?: boolean;
    rowClasses?: RowClass[];
    optionalComponents?: {
        filters?: boolean;
        pageNumbers?: boolean;
        itemsPerPage?: number;
        itemsPerPageOptions?: number[];
        iconSize?: number;
        header?: boolean;
        headerTitle?: string;
        headerDescription?: string;
        headerButton?: boolean;
        headerButtonText?: string;
        scrollable?: boolean;
    };
    // For server-side pagination
    onPageChange?: (page: number, itemsPerPage: number) => void;
    currentPage?: number;
    totalItems?: number;
}

function renderStatusBadge(status: string) {
    const badgeClass =
        status === "Complete"
            ? "badge-outline-primary"
            : status === "Pending"
            ? "badge-outline-secondary"
            : status === "In Progress"
            ? "badge-outline-info"
            : status === "Canceled"
            ? "badge-outline-danger"
            : "badge-outline-primary";
    return (
        <span className={`badge whitespace-nowrap ${badgeClass}`}>
            {status}
        </span>
    );
}

export default function RequestsTable<T extends Record<string, unknown>>({
    data,
    headerConfig = [],
    rowClasses,
    expanded,
    optionalComponents = {
        filters: true,
        pageNumbers: true,
        itemsPerPage: 6,
        itemsPerPageOptions: [3, 6, 10, 20, 30, 50],
        iconSize: 20,
        header: true,
        headerTitle: "Requests",
        headerDescription:
            "A list of all requests including their ID, requester, date, and status.",
        headerButton: false,
        headerButtonText: "Add Request",
        scrollable: true,
    },
    onPageChange,
    currentPage: propCurrentPage,
    totalItems,
}: TableProps<T>) {
    // Local state for items per page.
    const initialItemsPerPage = optionalComponents.itemsPerPage || 6;
    const [localItemsPerPage, setLocalItemsPerPage] =
        useState<number>(initialItemsPerPage);

    // Ensure the items-per-page options include the default.
    const defaultItemsPerPageOptions = [6, 10, 20, 30, 50];
    let itemsPerPageOptions =
        optionalComponents.itemsPerPageOptions || defaultItemsPerPageOptions;
    if (!itemsPerPageOptions.includes(initialItemsPerPage)) {
        itemsPerPageOptions = [
            ...itemsPerPageOptions,
            initialItemsPerPage,
        ].sort((a, b) => a - b);
    }

    // Pagination state.
    const [currentPage, setCurrentPage] = useState<number>(
        propCurrentPage || 1
    );

    const totalPages = totalItems
        ? Math.ceil(totalItems / localItemsPerPage)
        : Math.ceil(data.length / localItemsPerPage);

    // If server-side pagination is not used, slice data for client-side paging.
    const currentData = onPageChange
        ? data
        : data.slice(
              (currentPage - 1) * localItemsPerPage,
              currentPage * localItemsPerPage
          );

    const showPrevious = currentPage > 1;
    const showNext = currentPage < totalPages;

    // Handler for pagination.
    const goToPage = (page: number, overrideItemsPerPage?: number) => {
        setCurrentPage(page);
        if (onPageChange) {
            onPageChange(page, overrideItemsPerPage ?? localItemsPerPage);
        }
    };

    const handleExport = () => {
        ExportToExcel(data, headerConfig, "ExportedData");
    };

    // Local data state (for sorting and searching)
    const [datas, setDatas] = useState<T[]>([...data]);
    const [copyDatas, setCopyDatas] = useState<T[]>([...data]);
    const [sortBy, setSortBy] = useState<keyof T | null>(null);
    const [sortDirection, setSortDirection] = useState<"asc" | "desc" | null>(
        null
    );
    const [optionalHeaders, setOptionalHeaders] = useState<HeaderItem<T>[]>([
        ...headerConfig,
    ]);

    useEffect(() => {
        setDatas(data);
        setCopyDatas(data);
    }, [data]);

    const handleSort = (column: keyof T) => {
        if (!column) return;
        const sortedData = [...datas];
        if (sortBy === column) {
            if (sortDirection === "asc") {
                sortedData.sort((a, b) => {
                    const aVal = a[column];
                    const bVal = b[column];
                    if (typeof aVal === "number" && typeof bVal === "number") {
                        return (bVal as number) - (aVal as number);
                    }
                    return String(bVal).localeCompare(String(aVal));
                });
                setSortDirection("desc");
            } else {
                setDatas(copyDatas);
                setSortBy(null);
                setSortDirection(null);
                return;
            }
        } else {
            sortedData.sort((a, b) => {
                const aVal = a[column];
                const bVal = b[column];
                if (typeof aVal === "number" && typeof bVal === "number") {
                    return (aVal as number) - (bVal as number);
                }
                return String(aVal).localeCompare(String(bVal));
            });
            setSortBy(column);
            setSortDirection("asc");
        }
        setDatas(sortedData);
    };

    const handleSearch = (query: string) => {
        if (!query) {
            setDatas(copyDatas);
            return;
        }
        const lowerQuery = query.toLowerCase();
        const filteredData = copyDatas.filter((dataItem) => {
            for (const headerItem of optionalHeaders) {
                if (headerItem.Type === "text") {
                    const cellValue = String(
                        dataItem[headerItem.accessor] || ""
                    ).toLowerCase();
                    if (cellValue.includes(lowerQuery)) return true;
                }
            }
            return false;
        });
        setDatas(filteredData);
    };

    useEffect(() => {
        if (datas.length > 0 && headerConfig.length === 0) {
            const autoHeaders = getHeaders(datas) as HeaderItem<T>[];
            setOptionalHeaders(autoHeaders);
        } else {
            setOptionalHeaders(headerConfig);
        }
    }, [datas, headerConfig]);

    return (
        <div className="h-full px-4 sm:px-6 lg:px-8 flex flex-col">
            {/* Header Section */}
            {optionalComponents.header && (
                <div className="sm:flex sm:items-center">
                    <div className="sm:flex-auto">
                        <h1 className="text-base font-semibold text-gray-900">
                            {optionalComponents.headerTitle}
                        </h1>
                        <p className="mt-2 text-sm text-gray-700">
                            {optionalComponents.headerDescription}
                        </p>
                    </div>
                    {optionalComponents.headerButton && (
                        <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
                            <button
                                type="button"
                                className="block rounded-md bg-indigo-600 px-3 py-2 text-center text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                            >
                                {optionalComponents.headerButtonText}
                            </button>
                        </div>
                    )}
                </div>
            )}

            {/* Filters and Export */}
            {optionalComponents.filters && (
                <div className="flex justify-start mt-4">
                    <button
                        type="button"
                        onClick={handleExport}
                        className="mr-4 rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500"
                    >
                        Export to Excel
                    </button>
                    <LabelFilter onSearch={handleSearch} />
                </div>
            )}

            {/* Table and Pagination */}
            <div className="flex flex-col flex-1 mt-2">
                <div className="flex-1 -mx-4 -my-2 overflow-y-hidden overflow-x-auto sm:-mx-6 lg:-mx-8">
                    <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
                        <div
                            className={`ring-1 shadow-sm ring-black/5 sm:rounded-lg ${
                                optionalComponents.scrollable
                                    ? expanded
                                        ? "max-h-[50vh] overflow-y-auto"
                                        : "max-h-[80vh] overflow-y-auto"
                                    : ""
                            }`}
                        >
                            <table className="min-w-full divide-y divide-gray-300">
                                <thead className="bg-gray-50">
                                    <tr>
                                        {optionalHeaders.map(
                                            (headerItem, index) => (
                                                <th
                                                    key={index}
                                                    onClick={() =>
                                                        handleSort(
                                                            headerItem.accessor
                                                        )
                                                    }
                                                    className={
                                                        index === 0
                                                            ? "py-3.5 pr-3 pl-4 text-left text-sm font-semibold text-gray-900 sm:pl-6 cursor-pointer"
                                                            : "px-3 py-3.5 text-left text-sm font-semibold text-gray-900 cursor-pointer"
                                                    }
                                                >
                                                    {headerItem.Header}
                                                    {sortBy ===
                                                        headerItem.accessor &&
                                                        sortDirection ===
                                                            "asc" && (
                                                            <span className="ml-1">
                                                                ▲
                                                            </span>
                                                        )}
                                                    {sortBy ===
                                                        headerItem.accessor &&
                                                        sortDirection ===
                                                            "desc" && (
                                                            <span className="ml-1">
                                                                ▼
                                                            </span>
                                                        )}
                                                </th>
                                            )
                                        )}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200 bg-white">
                                    {currentData.map((rowItem, rowIndex) => (
                                        <tr
                                            key={rowIndex}
                                            className="hover:bg-gray-50"
                                        >
                                            {optionalHeaders.map(
                                                (headerItem, colIndex) => {
                                                    const extraClass =
                                                        rowClasses?.find(
                                                            (info) =>
                                                                info.rowIndex ===
                                                                    rowIndex &&
                                                                info.colIndex ===
                                                                    colIndex
                                                        )?.className;
                                                    const baseClasses =
                                                        colIndex === 0
                                                            ? "py-4 pr-3 pl-4 text-sm font-medium whitespace-nowrap text-gray-900 sm:pl-6"
                                                            : "px-3 py-4 text-sm whitespace-nowrap text-gray-500";
                                                    if (
                                                        headerItem.accessor ===
                                                        "status"
                                                    ) {
                                                        return (
                                                            <td
                                                                key={colIndex}
                                                                className={`${baseClasses} ${
                                                                    extraClass ||
                                                                    ""
                                                                }`}
                                                            >
                                                                {renderStatusBadge(
                                                                    String(
                                                                        rowItem[
                                                                            headerItem
                                                                                .accessor
                                                                        ]
                                                                    )
                                                                )}
                                                            </td>
                                                        );
                                                    }
                                                    if (
                                                        headerItem.Type ===
                                                        "text"
                                                    ) {
                                                        return (
                                                            <td
                                                                key={colIndex}
                                                                className={`${baseClasses} ${
                                                                    headerItem.cellClasses ||
                                                                    ""
                                                                } ${
                                                                    extraClass ||
                                                                    ""
                                                                }`}
                                                            >
                                                                {String(
                                                                    rowItem[
                                                                        headerItem
                                                                            .accessor
                                                                    ] || ""
                                                                )}
                                                            </td>
                                                        );
                                                    }
                                                    if (
                                                        headerItem.Type ===
                                                            "button" &&
                                                        headerItem.func
                                                    ) {
                                                        let disabled = false;
                                                        if (
                                                            headerItem.condition
                                                        ) {
                                                            if (
                                                                typeof headerItem.condition ===
                                                                "function"
                                                            ) {
                                                                disabled =
                                                                    !headerItem.condition(
                                                                        rowItem
                                                                    );
                                                            } else {
                                                                disabled =
                                                                    !rowItem[
                                                                        headerItem.condition as keyof T
                                                                    ];
                                                            }
                                                        }
                                                        return (
                                                            <td
                                                                key={colIndex}
                                                                className={`${baseClasses} ${
                                                                    headerItem.cellClasses ||
                                                                    ""
                                                                } ${
                                                                    extraClass ||
                                                                    ""
                                                                }`}
                                                            >
                                                                <button
                                                                    onClick={() => {
                                                                        if (
                                                                            !disabled
                                                                        ) {
                                                                            headerItem.func!(
                                                                                rowItem[
                                                                                    headerItem
                                                                                        .accessor
                                                                                ]
                                                                            );
                                                                        }
                                                                    }}
                                                                    disabled={
                                                                        disabled
                                                                    }
                                                                    className={`rounded-md border border-indigo-600 bg-white px-3 py-1 text-sm font-medium text-indigo-600 hover:bg-indigo-600 hover:text-white ${
                                                                        disabled
                                                                            ? "opacity-50 cursor-not-allowed"
                                                                            : ""
                                                                    }`}
                                                                >
                                                                    {
                                                                        headerItem.Header
                                                                    }
                                                                </button>
                                                            </td>
                                                        );
                                                    }
                                                    return (
                                                        <td
                                                            key={colIndex}
                                                            className={`${baseClasses} ${
                                                                headerItem.cellClasses ||
                                                                ""
                                                            } ${
                                                                extraClass || ""
                                                            }`}
                                                        >
                                                            {String(
                                                                rowItem[
                                                                    headerItem
                                                                        .accessor
                                                                ] || ""
                                                            )}
                                                        </td>
                                                    );
                                                }
                                            )}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Pagination controls */}
                <div className="mt-auto flex items-center justify-between border-t border-gray-200 px-2 py-3 sm:px-4">
                    <div className="flex items-center space-x-4">
                        <select
                            value={localItemsPerPage}
                            onChange={(e) => {
                                const newValue = parseInt(e.target.value, 10);
                                setLocalItemsPerPage(newValue);
                                setCurrentPage(1);
                                if (onPageChange) {
                                    onPageChange(1, newValue);
                                }
                            }}
                            className="border rounded p-1 text-sm"
                        >
                            {itemsPerPageOptions.map((option) => (
                                <option key={option} value={option}>
                                    {option}
                                </option>
                            ))}
                        </select>
                    </div>
                    {optionalComponents.pageNumbers && (
                        <span className="text-sm text-gray-700">
                            Page {currentPage} of {totalPages}
                        </span>
                    )}
                    <div className="flex space-x-2">
                        <button
                            onClick={() => goToPage(1)}
                            disabled={currentPage === 1}
                            className="relative inline-flex items-center rounded-md border border-gray-300 bg-white px-2 py-2 text-sm font-medium text-gray-500 hover:bg-gray-50"
                        >
                            <MdOutlineFirstPage
                                size={optionalComponents.iconSize}
                            />
                        </button>
                        <button
                            onClick={() => goToPage(currentPage - 1)}
                            disabled={!showPrevious}
                            className="relative inline-flex items-center rounded-md border border-gray-300 bg-white px-2 py-2 text-sm font-medium text-gray-500 hover:bg-gray-50"
                        >
                            <MdKeyboardArrowLeft
                                size={optionalComponents.iconSize}
                            />
                        </button>
                        <button
                            onClick={() => goToPage(currentPage + 1)}
                            disabled={!showNext}
                            className="relative inline-flex items-center rounded-md border border-gray-300 bg-white px-2 py-2 text-sm font-medium text-gray-500 hover:bg-gray-50"
                        >
                            <MdKeyboardArrowRight
                                size={optionalComponents.iconSize}
                            />
                        </button>
                        <button
                            onClick={() => goToPage(totalPages)}
                            disabled={currentPage === totalPages}
                            className="relative inline-flex items-center rounded-md border border-gray-300 bg-white px-2 py-2 text-sm font-medium text-gray-500 hover:bg-gray-50"
                        >
                            <MdOutlineLastPage
                                size={optionalComponents.iconSize}
                            />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
