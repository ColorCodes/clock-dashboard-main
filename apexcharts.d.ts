// apexcharts.d.ts
import "apexcharts";

declare module "apexcharts" {
    export interface ApexPlotOptions {
        bar?: {
            horizontal?: boolean;
            columnWidth?: string | number;
            barHeight?: string | number;
            distributed?: boolean;
            borderRadius?: number;
            // Add the missing property
            endingShape?: string;
            // Include any other properties if necessary
            [key: string]: any;
        };
    }
}
