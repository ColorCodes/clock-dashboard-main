import React, { useState, ChangeEvent } from "react";

function LabelPassword({
    name,
    labelName,
    value = "",
    register,
    setValue,
    type = "password",
    insideObject = "",
    labelClassName = "text-gray-500 font-roboto",
    inputClassName = "mt-1 block w-full py-2 px-2 text-gray-500 border border-gray-400 bg-white rounded-md shadow-sm focus:outline-none focus:ring-sky-900",
    divClassName = "flex flex-col justify-between align-middle mb-2",
    errorMessage = "Ingresa contraseña",
    object = true,
    pattern = /[a-zA-Z][+-]$/,
    disable = false,
}: InputsProps) {
    const [error, setError] = useState<boolean>(false);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const inputValue = e.target.value;
        if (!pattern.test(inputValue)) {
            setError(true);
        } else {
            setError(false);
        }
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
    };

    return (
        <div className={divClassName}>
            <label htmlFor={name} className={labelClassName}>
                <strong>{labelName}</strong>
            </label>
            <input
                type={type}
                name={name}
                disabled={disable}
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

export default LabelPassword;
