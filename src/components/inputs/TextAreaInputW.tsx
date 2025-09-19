import React from "react";

function TextAreaInputW({ 
    value, 
    inputClassName,
    labelClassName = "bold",
    divClassName = "mb-2",
    labelName, 
    name, 
    register, 
    required, 
    readOnly,
    rows,
    size = 100
}: InputsProps) {
    return (
        <div className={divClassName}>
            <p className={labelClassName}>
                {labelName}
            </p>
            <textarea
                className={inputClassName}
                name={name}
                style={{ width: `${size}%` }}
                rows={rows}
                {...register(name)}
                defaultValue={value}
                required = {required}
                readOnly = {readOnly}
            />
        </div>
    );
}

export default TextAreaInputW;