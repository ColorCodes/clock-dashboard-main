import React, { useState, ChangeEvent } from "react";

function TextAreaInput({
    name,
    labelName,
    value = "",
    register,
    setValue,
    insideObject = "",
    labelClassName = "text-gray-500 font-roboto",
    inputClassName = "mt-1 block w-full py-2 px-2 text-gray-500 border border-gray-400 bg-light-gray bg-white rounded-md shadow-sm focus:outline-none focus:ring-sky-900 ",
    divClassName = "flex flex-col justify-between align-middle mb-2 w-1/5",
    errorMessage = "*",
    pattern = /^[a-zA-Z\s]+$/, // Default pattern for letters
    object = true,
    disable = false,
    array = false,
    rows = 4,
    arrayIndex,
}: InputsProps) {
    const [error, setError] = useState(false);

    const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
        const inputValue = e.target.value;

        if (!array) {
            if (pattern.test(inputValue)) {
                setError(false);
                if (setValue && !insideObject && !object) {
                    setValue(inputValue);
                } else if (setValue && !insideObject && object) {
                    setValue({ ...value, [name]: inputValue });
                } else if (setValue && insideObject) {
                    setValue({
                        ...value,
                        [insideObject]: {
                            ...value[insideObject],
                            [name]: inputValue,
                        },
                    });
                }
            } else {
                setError(true);
                // Handling error state without altering value directly
            }
        } else {
            const arrayObject = [...value];
            if (pattern.test(inputValue)) {
                setError(false);
                if (
                    setValue &&
                    !insideObject &&
                    !object &&
                    typeof arrayIndex === "number"
                ) {
                    arrayObject[arrayIndex] = inputValue;
                    setValue([...arrayObject]);
                } else if (
                    setValue &&
                    arrayObject &&
                    typeof arrayIndex === "number" &&
                    !insideObject &&
                    object
                ) {
                    arrayObject[arrayIndex][name] = inputValue;
                    setValue([...arrayObject]);
                } else if (
                    setValue &&
                    insideObject &&
                    arrayObject &&
                    typeof arrayIndex === "number" &&
                    object
                ) {
                    arrayObject[arrayIndex][insideObject][name] = inputValue;
                    setValue([...arrayObject]);
                }
            } else {
                setError(true);
                // Handling error state without altering value directly
            }
        }
    };

    return (
        <div className={divClassName}>
            <label htmlFor={name} className={`flex ${labelClassName}`}>
                <strong>{labelName}</strong>
                {error && <p className="text-red-800">{errorMessage}</p>}
            </label>
            <textarea
                disabled={disable}
                name={name}
                className={`${
                    disable ? `${inputClassName} bg-light-gray` : inputClassName
                }`}
                defaultValue={
                    insideObject && !array
                        ? value[insideObject][name]
                        : !insideObject &&
                          array &&
                          typeof arrayIndex === "number"
                        ? value[arrayIndex][name]
                        : value[name]
                }
                rows={rows}
                {...(register && register(name))}
                onChange={handleChange}
            />
        </div>
    );
}

export default TextAreaInput;
