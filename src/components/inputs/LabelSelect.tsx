import React, { ChangeEvent } from "react";

function LabelSelect({
    name,
    labelName,
    value = {},
    setValue,
    register,
    insideObject = "",
    options = [],
    optionalValues = [],
    disable = false,
    labelClassName = "text-gray-500 font-roboto ",
    inputClassName = "mt-1 block w-full py-2 px-2 text-gray-500 border border-gray-400 bg-white rounded-md shadow-sm focus:outline-none focus:ring-sky-900",
    divClassName = "flex flex-col justify-between align-middle mb-2",
    object = true,
}: InputsProps) {
    // Función para manejar cambios en el input
    const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
        const inputValue = e.target.value || null;

        if (setValue) {
            if (object) {
                if (!insideObject) {
                    setValue({ ...value, [name]: inputValue });
                } else {
                    setValue({
                        ...value,
                        [insideObject]: {
                            ...value[insideObject],
                            [name]: inputValue,
                        },
                    });
                }
            } else {
                setValue(inputValue);
            }
        }
    };

    return (
        <div className={divClassName}>
            <label className={labelClassName}>
                <strong>{labelName}</strong>
            </label>

            <select
                disabled={disable}
                name={name}
                className={
                    disable ? ` bg-gray-100 ${inputClassName}` : inputClassName
                }
                // style={{ width: `${size}px` }}
                defaultValue={
                    !object
                        ? value
                        : insideObject
                        ? value[insideObject][name]
                        : value[name]
                }
                // onChange={(e) => handleChange(e)}
                {...(register ? register(name) : { onChange: handleChange })}
            >
                {options.map((option, i) => {
                    return (
                        <option
                            key={option}
                            value={optionalValues[i] || option}
                            selected={
                                (!object
                                    ? value
                                    : insideObject
                                    ? value[insideObject][name]
                                    : value[name]) === option
                            }
                        >
                            {option}
                        </option>
                    );
                })}
            </select>
        </div>
    );
}

export default LabelSelect;
