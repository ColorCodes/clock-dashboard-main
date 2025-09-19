import { DateTime } from "luxon";
import { ChangeEvent } from "react";

function LabelDateTime({
    name,
    labelName,
    value = {},
    setValue,
    register,
    insideObject = "",
    disable = false,
    minDate,
    maxDate,
    labelClassName = "text-gray-500 font-roboto",
    inputClassName = "mt-1 block w-full py-2 px-2 text-gray-500 border border-gray-400 bg-white rounded-md shadow-sm focus:outline-none focus:ring-sky-900",
    divClassName = "flex flex-col justify-between align-middle mb-2",
}: InputsProps) {
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const inputValue = e.target.value;
        if (setValue && !insideObject) {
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
                min={minDate}
                max={maxDate}
                disabled={disable}
                type="datetime-local"
                name={name}
                className={inputClassName}
                // The defaultValue uses Luxon to format the ISO value including time.
                defaultValue={
                    insideObject
                        ? DateTime.fromISO(value[insideObject][name]).toFormat(
                              "yyyy-MM-dd'T'HH:mm"
                          )
                        : DateTime.fromISO(value[name]).toFormat(
                              "yyyy-MM-dd'T'HH:mm"
                          )
                }
                onChange={(e) => handleChange(e)}
                {...(register && register(name))}
            />
        </div>
    );
}

export default LabelDateTime;
