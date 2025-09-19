/* eslint-disable @typescript-eslint/no-explicit-any */

import { HeaderItem } from "@/components/RequestTable";
import * as XLSX from "xlsx";

/**
 * Retrieves headers from the provided data array (expected to be an array of objects)
 * and returns an array of header objects with arranged properties for displaying in a table.
 *
 * @param {any[]} data - An array of objects from which the headers will be extracted.
 * @returns {any[]} An array of header objects with properties such as Header, accessor, and styles.
 */
export function getHeaders(data: any[]): any[] {
    if (!Array.isArray(data) || data.length === 0 || data[0] == null) {
        // If data is not an array, is empty, or its first element is null/undefined, return an empty array.
        return [];
    }
    const keys = Object.keys(data[0]);
    const result = keys.map(function (column: string) {
        if (column) {
            return {
                Header: column,
                accessor: column,
                Type: "text",
                headerClasses:
                    "px-6 py-3 text-xs bg-blue-agi text-white text-whiteuppercase tracking-wider text-center font-bold",
                cellClasses: "px-2 py-4 whitespace-nowrap bg-slate-100",
                conditionalCellClasses:
                    "px-2 py-4 whitespace-nowrap text-red bg-slate-100 font-bold",
            };
        } else {
            return {
                Header: "Action",
                accessor: "edit",
                headerClasses:
                    "px-6 py-3 text-xs bg-blue-agi text-white text-whiteuppercase tracking-wider text-center font-bold",
            };
        }
    });
    return result;
}

/**
 * Exports the provided data as an Excel file using the XLSX library.
 *
 * @param {any[]} data - The data to be exported (an array of objects).
 * @param {HeaderItem[]} headersConfig - The configuration for the headers (including header names and accessors).
 * @param {string} fileName - The desired file name (without extension) for the exported Excel file.
 * @returns {void}
 */
export function ExportToExcel(
    data: any[],
    headersConfig: HeaderItem[],
    fileName: string
): void {
    // Process headers based on configuration.
    const headers = headersConfig.map(function (header: any) {
        return header.Header;
    });

    // Process data to match the header configuration.
    const processedData = data.map(function (row: any) {
        return headersConfig.map(function (header: any) {
            const cellValue = row[header.accessor];
            return typeof cellValue === "string" ||
                typeof cellValue === "number"
                ? cellValue.toString()
                : "";
        });
    });

    // Create worksheet from headers and processed data.
    const ws = XLSX.utils.aoa_to_sheet([headers, ...processedData]);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
    XLSX.writeFile(wb, `${fileName}.xlsx`);
}




/**
 * Converts a browser PushSubscription object to a plain JSON-serializable
 * object including the `keys` field required by the backend.
 *
 * @param subscription - The PushSubscription object returned by the browser.
 * @returns A plain object matching the structure expected by the backend.
 */
export function serializePushSubscription(
  subscription: PushSubscription
): SerializablePushSubscription {
  // Serialize using JSON to access hidden fields like `keys`
  const raw = JSON.parse(JSON.stringify(subscription));
  return {
    endpoint: subscription.endpoint,
    expirationTime: subscription.expirationTime ?? null,
    keys: {
      p256dh: raw.keys?.p256dh,
      auth: raw.keys?.auth,
    },
  };
}