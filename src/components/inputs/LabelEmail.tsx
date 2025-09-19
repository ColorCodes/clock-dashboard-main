import React, { useState, ChangeEvent } from "react";

function LabelEmail({
    name,
    labelName,
    value = "",
    register,
    setValue,
    type = "email",
    insideObject = "",
    labelClassName = "text-gray-500 font-roboto",
    inputClassName = "mt-1 block w-full py-2 px-2 text-gray-500 border border-gray-400 bg-white rounded-md shadow-sm focus:outline-none focus:ring-sky-900",
    divClassName = "flex flex-col justify-between align-middle mb-2",
    errorMessage = "Dirección de correo inválida",
    object = true,
    pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/i,
}: InputsProps) {
    const [error, setError] = useState(false);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const inputValue = e.target.value;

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
                delete obj[name];
                setValue(obj);
            } else if (setValue && insideObject) {
                const obj = { ...value };
                delete obj[insideObject][name];
                setValue(obj);
            }
        }
    };

    return (
        <div className={divClassName}>
            <label htmlFor={name} className={labelClassName}>
                <strong>{labelName}</strong>
            </label>
            <input
                type={type}
                name={name}
                className={inputClassName}
                defaultValue={
                    insideObject ? value[insideObject][name] : value[name]
                }
                {...(register ? register(name) : {})}
                onChange={handleChange}
            />
            {error && <div className="text-red">{errorMessage}</div>}
        </div>
    );
}

export default LabelEmail;
