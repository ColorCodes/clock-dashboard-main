import React, { useState, ChangeEvent } from "react";

function LabelInput({
    name,
    labelName,
    value = "",
    register,
    setValue,
    type = "text",
    insideObject = "",
    labelClassName = "text-gray-500 font-roboto",
    inputClassName = "mt-1 block w-full py-2 px-2 text-gray-500 border border-gray-400 bg-light-gray bg-white rounded-md shadow-sm focus:outline-none focus:ring-sky-900 ",
    divClassName = "flex flex-col justify-between align-middle mb-2 w-1/5",
    errorMessage = "*",
    pattern = /^[a-zA-Z\s]+$/, // Default pattern for letters
    object = true,
    disable = false,
    array = false,
    arrayIndex,
}: InputsProps) {
    const [error, setError] = useState(false);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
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
                if (setValue && !insideObject && !object) {
                    setValue("");
                } else if (setValue && !insideObject && object) {
                    const obj = { ...value };
                    obj[name] = "";
                    setValue(obj);
                } else if (setValue && insideObject) {
                    const obj = { ...value };
                    obj[insideObject][name] = "";
                    setValue(obj);
                }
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
                if (
                    setValue &&
                    !insideObject &&
                    !object &&
                    arrayIndex !== undefined
                ) {
                    arrayObject[arrayIndex] = "";
                    setValue([...arrayObject]);
                } else if (
                    setValue &&
                    !insideObject &&
                    object &&
                    arrayIndex !== undefined
                ) {
                    const obj = { ...arrayObject[arrayIndex] };
                    obj[name] = "";
                    setValue([...arrayObject]);
                } else if (
                    setValue &&
                    insideObject &&
                    arrayIndex !== undefined
                ) {
                    const obj = { ...arrayObject[arrayIndex] };
                    obj[insideObject][name] = "";
                    setValue([...arrayObject]);
                }
            }
        }
    };

    return (
        <div className={divClassName}>
            <label htmlFor={name} className={`flex ${labelClassName}`}>
                <strong>{labelName} </strong>
                {error && <p className="text-red">{errorMessage}</p>}
            </label>
            <input
                disabled={disable}
                type={type}
                name={name}
                className={
                    disable ? `${inputClassName} bg-light-gray` : inputClassName
                }
                defaultValue={
                    insideObject && !array
                        ? value[insideObject][name]
                        : !insideObject &&
                          array &&
                          typeof arrayIndex === "number"
                        ? value[arrayIndex][name]
                        : value[name]
                }
                {...(register ? register(name) : {})}
                onChange={handleChange}
            />
        </div>
    );
}

export default LabelInput;
