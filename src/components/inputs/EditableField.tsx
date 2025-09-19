import React from "react";
import { DateTime } from "luxon";
import LabelInput from "@/components/inputs/LabelInput";
import LabelSelect from "@/components/inputs/LabelSelect";
import LabelDate from "@/components/inputs/LabelDate";

// Define the expected field types.
type FieldType = "text" | "select" | "date";

// Define the configuration for an editable field.
interface FieldConfig {
    type: FieldType;
    label: string;
    // For select types, provide options and optionally visible options.
    options?: string[];
    visibleOptions?: string[];
}

// Define the shape of the value object.
// This assumes that value is an object with keys (like "personalInfo")
// that themselves are objects mapping field names to a string or number.
interface EditableFieldValue {
    [key: string]: {
        [field: string]: string | number;
    };
}

interface EditableFieldProps {
    fieldName: string;
    fieldConfig: FieldConfig;
    value: EditableFieldValue;
    insideObject: string;
    setValue: (newValue: EditableFieldValue) => void;
    editing: boolean;
}

export default function EditableField({
    fieldName,
    fieldConfig,
    value,
    insideObject,
    setValue,
    editing,
}: EditableFieldProps) {
    // When not editing, display a simple label and value.
    if (!editing) {
        let displayValue = "";
        if (value && value[insideObject]) {
            const storedValue = value[insideObject][fieldName];
            if (fieldConfig.type === "select") {
                // Check if both arrays exist and have different lengths.
                if (
                    fieldConfig.options &&
                    fieldConfig.visibleOptions &&
                    fieldConfig.options.length !==
                        fieldConfig.visibleOptions.length
                ) {
                    // Filter out empty strings from both arrays.
                    const filteredOptions = fieldConfig.options.filter(
                        (opt: string) => opt !== ""
                    );
                    const filteredVisible = fieldConfig.visibleOptions.filter(
                        (opt: string) => opt !== ""
                    );
                    const index = filteredOptions.indexOf(String(storedValue));
                    displayValue =
                        index !== -1 && filteredVisible[index]
                            ? filteredVisible[index]
                            : String(storedValue);
                } else {
                    // Otherwise, use the direct mapping.
                    const index = fieldConfig.options?.indexOf(
                        String(storedValue)
                    );
                    displayValue =
                        index !== undefined &&
                        index !== -1 &&
                        fieldConfig.visibleOptions &&
                        fieldConfig.visibleOptions[index]
                            ? fieldConfig.visibleOptions[index]
                            : String(storedValue);
                }
            } else if (fieldConfig.type === "date") {
                // Format the date with Luxon to "DD/MM/YYYY"
                displayValue = DateTime.fromISO(String(storedValue)).toFormat(
                    "dd/MM/yyyy"
                );
            } else {
                displayValue = String(storedValue);
            }
        }
        return (
            <div className="flex items-center justify-between w-full p-2 border-b border-gray-200">
                <span className="text-sm font-medium text-gray-600">
                    {fieldConfig.label}:
                </span>
                <span className="text-base">{displayValue}</span>
            </div>
        );
    }

    // When editing, render the corresponding input component.
    if (fieldConfig.type === "text") {
        return (
            <LabelInput
                divClassName="flex flex-col w-full px-1"
                labelClassName="w-4/6"
                inputClassName="w-full border rounded-md p-2"
                name={fieldName}
                labelName={fieldConfig.label}
                value={value}
                insideObject={insideObject}
                setValue={setValue}
                pattern={/./}
            />
        );
    } else if (fieldConfig.type === "select") {
        return (
            <LabelSelect
                options={fieldConfig.visibleOptions}
                optionalValues={fieldConfig.options}
                divClassName="flex flex-col w-full px-1"
                labelClassName="w-4/6"
                inputClassName="w-full border rounded-md p-2"
                name={fieldName}
                labelName={fieldConfig.label}
                value={value}
                insideObject={insideObject}
                setValue={setValue}
            />
        );
    } else if (fieldConfig.type === "date") {
        return (
            <LabelDate
                divClassName="flex flex-col w-full px-1"
                labelClassName="w-4/6"
                inputClassName="w-full border rounded-md p-2"
                name={fieldName}
                labelName={fieldConfig.label}
                value={value}
                insideObject={insideObject}
                setValue={setValue}
                pattern={/\d{2,4}\-\d{1,2}\-\d{1,2}/}
            />
        );
    }

    return null;
}
