import React from "react";

function LabelInputRead({ 
    name, 
    inputClassName = "rounded-lg p-1",
    divClassName = "flex justify-between gap-5 align-middle mb-2",
    labelClassName = "bold",
    labelName, 
    value,
    type,
    size = 250
}:InputsProps) {
    return (
        <div className={divClassName}>
            <label htmlFor={name} className={labelClassName}>
                <p>{labelName}</p>
            </label>
            <input
                type={type}
                className={inputClassName}
                style={{ width: `${size}px` }}
                defaultValue={value}
                readOnly
            />
        </div>
    );
}

export default LabelInputRead;
