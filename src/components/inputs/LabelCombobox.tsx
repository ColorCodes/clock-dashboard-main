import { FC, ChangeEvent, useState } from "react";

// Define a type for simple (non-nested) object values.
export type SimpleValue = string | number;

// This type represents the shape of an object value,
// where keys map to SimpleValue.
export type ObjectValue = Record<string, SimpleValue>;

// For nested objects, we assume that the inner object follows the same pattern.
export type NestedValue = Record<string, ObjectValue>;

// The parent value type can be one of the following:
// - A simple string (or number)
// - An object with key/value pairs
// - A nested object (if insideObject is used)
// If array is true, value will be an array of such types.
export type ComboboxValue = string | number | ObjectValue | NestedValue;

interface LabelComboboxProps {
    name: string;
    labelName: string;
    // Parent's state value can be a single value or an array of values.
    value: ComboboxValue | ComboboxValue[];
    // The setter receives a new value of the same type.
    setValue: (newValue: ComboboxValue | ComboboxValue[]) => void;
    options: string[]; // Array of visible option strings.
    // When provided, these should be primitive values (e.g. string or number).
    optionalValues?: (string | number)[];
    visibleOptions?: string[]; // Optional array for display if different than options.
    disable?: boolean;
    labelClassName?: string;
    inputClassName?: string;
    divClassName?: string;
    // When the value is an object, this indicates the nested key to use.
    insideObject?: string;
    // If true, the value is expected to be an object.
    object?: boolean;
    // If true, the value is an array.
    array?: boolean;
    // When array is true, this indicates the index to update.
    arrayIndex?: number;
}

const LabelCombobox: FC<LabelComboboxProps> = ({
    name,
    labelName,
    value,
    setValue,
    options,
    optionalValues = [],
    visibleOptions,
    disable = false,
    labelClassName = "text-gray-500 font-roboto",
    inputClassName = "mt-1 block w-full py-2 px-2 text-gray-500 border border-gray-400 bg-white rounded-md shadow-sm focus:outline-none focus:ring-sky-900",
    divClassName = "flex flex-col justify-between align-middle mb-2",
    insideObject = "",
    object = true,
    array = false,
    arrayIndex,
}) => {
    // Always initialize with an empty string.
    const [inputText, setInputText] = useState<string>("");
    const [dropdownVisible, setDropdownVisible] = useState<boolean>(false);
    const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);
    const [optionSelected, setOptionSelected] = useState<boolean>(false);

    // Filter the provided options.
    const filteredOptions = options.filter((opt) =>
        String(opt).toLowerCase().includes(inputText.toLowerCase())
    );

    // Update parent's state. The new value is assumed to be a simple value (string or number).
    const updateValue = (newVal: string | number) => {
        if (!array) {
            if (!insideObject && !object) {
                // Value is a primitive.
                setValue(newVal);
            } else if (!insideObject && object) {
                // Value is an object. Type cast to ObjectValue.
                setValue({ ...((value as ObjectValue) || {}), [name]: newVal });
            } else if (insideObject) {
                // Value is a nested object.
                setValue({
                    ...((value as NestedValue) || {}),
                    [insideObject]: {
                        ...((value as NestedValue)?.[insideObject] || {}),
                        [name]: newVal,
                    },
                });
            }
        } else {
            // Array-based update.
            const arrayObject = Array.isArray(value)
                ? [...(value as ComboboxValue[])]
                : [];
            if (!insideObject && !object && typeof arrayIndex === "number") {
                arrayObject[arrayIndex] = newVal;
                setValue(arrayObject);
            } else if (
                !insideObject &&
                object &&
                typeof arrayIndex === "number"
            ) {
                arrayObject[arrayIndex] = {
                    ...((arrayObject[arrayIndex] as ObjectValue) || {}),
                    [name]: newVal,
                };
                setValue(arrayObject);
            } else if (insideObject && typeof arrayIndex === "number") {
                arrayObject[arrayIndex] = {
                    ...((arrayObject[arrayIndex] as NestedValue) || {}),
                    [insideObject]: {
                        ...((arrayObject[arrayIndex] as NestedValue)?.[
                            insideObject
                        ] || {}),
                        [name]: newVal,
                    },
                };
                setValue(arrayObject);
            }
        }
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        setInputText(newValue);
        setHighlightedIndex(-1);
    };

    const handleFocus = () => {
        setDropdownVisible(true);
    };

    const handleBlur = () => {
        setTimeout(() => {
            setDropdownVisible(false);
            // If an option was selected, don't override it.
            if (optionSelected) {
                setOptionSelected(false);
                setHighlightedIndex(-1);
                return;
            }
            const trimmed = inputText.trim().toLowerCase();
            const matchedIndex = options.findIndex(
                (opt) => String(opt).toLowerCase() === trimmed
            );
            if (matchedIndex !== -1) {
                setInputText(options[matchedIndex]);
                if (optionalValues.length === options.length) {
                    updateValue(optionalValues[matchedIndex]);
                } else {
                    updateValue(options[matchedIndex]);
                }
            } else {
                updateValue(inputText);
            }
            setHighlightedIndex(-1);
        }, 150);
    };

    const handleSelectOption = (index: number) => {
        setOptionSelected(true);
        setInputText(options[index]);
        if (optionalValues.length === options.length) {
            updateValue(optionalValues[index]);
        } else {
            updateValue(options[index]);
        }
        setDropdownVisible(false);
        setHighlightedIndex(-1);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (!dropdownVisible) return;
        if (e.key === "ArrowDown" || e.key === "Tab") {
            e.preventDefault();
            if (highlightedIndex === -1 && filteredOptions.length > 0) {
                setHighlightedIndex(0);
            } else if (highlightedIndex < filteredOptions.length - 1) {
                setHighlightedIndex(highlightedIndex + 1);
            }
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            if (highlightedIndex > 0) {
                setHighlightedIndex(highlightedIndex - 1);
            }
        } else if (e.key === "Enter") {
            if (filteredOptions.length > 0 && highlightedIndex !== -1) {
                e.preventDefault();
                const selectedOption = filteredOptions[highlightedIndex];
                const absoluteIndex = options.findIndex(
                    (opt) =>
                        String(opt).toLowerCase() ===
                        selectedOption.toLowerCase()
                );
                if (absoluteIndex !== -1) {
                    handleSelectOption(absoluteIndex);
                    (e.currentTarget as HTMLInputElement).blur();
                } else {
                    e.preventDefault();
                    (e.currentTarget as HTMLInputElement).blur();
                }
            } else if (filteredOptions.length === 1) {
                e.preventDefault();
                // If only one option is available, select it.
                const idx = options.findIndex(
                    (opt) =>
                        String(opt).toLowerCase() ===
                        filteredOptions[0].toLowerCase()
                );
                if (idx !== -1) {
                    handleSelectOption(idx);
                    (e.currentTarget as HTMLInputElement).blur();
                }
            } else {
                e.preventDefault();
                (e.currentTarget as HTMLInputElement).blur();
            }
        }
    };

    return (
        <div className={divClassName}>
            <label className={labelClassName}>
                <strong>{labelName}</strong>
            </label>
            <div className="relative">
                <input
                    type="text"
                    name={name}
                    className={
                        disable
                            ? `bg-gray-100 ${inputClassName}`
                            : inputClassName
                    }
                    value={inputText}
                    disabled={disable}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    onKeyDown={handleKeyDown}
                    autoComplete="off"
                />
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 text-gray-400 absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                >
                    <path
                        fillRule="evenodd"
                        d="M10 12a1 1 0 01-.707-.293l-4-4a1 1 0 111.414-1.414L10 9.586l3.293-3.293a1 1 0 111.414 1.414l-4 4A1 1 0 0110 12z"
                        clipRule="evenodd"
                    />
                </svg>
                {dropdownVisible && filteredOptions.length > 0 && (
                    <ul className="absolute z-10 w-full border border-gray-300 bg-white mt-0 max-h-40 overflow-y-auto">
                        {filteredOptions.map((opt, index) => {
                            const absoluteIndex = options.findIndex(
                                (o) =>
                                    String(o).toLowerCase() ===
                                    opt.toLowerCase()
                            );
                            return (
                                <li
                                    key={absoluteIndex}
                                    className={`p-2 cursor-pointer hover:bg-gray-100 ${
                                        index === highlightedIndex
                                            ? "bg-gray-200"
                                            : ""
                                    }`}
                                    onMouseDown={() =>
                                        handleSelectOption(absoluteIndex)
                                    }
                                >
                                    {visibleOptions &&
                                    visibleOptions.length === options.length
                                        ? visibleOptions[absoluteIndex]
                                        : opt}
                                </li>
                            );
                        })}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default LabelCombobox;
