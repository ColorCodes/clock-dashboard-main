/* eslint-disable @typescript-eslint/no-explicit-any */
interface InputsProps {
    name: string;
    labelName: string;
    value?: any;
    setValue?: any;
    currentValue?: string;
    register?: any;
    options?: string[];
    optionalValues?: string[];
    labelClassName?: string;
    inputClassName?: string;
    divClassName?: string;
    disable?: boolean;
    size?: number;
    required?: boolean;
    readOnly?: boolean;
    rows?: number;
    type?: string;
    minDate?: string;
    maxDate?: string;
    //pattern?: string;
    pattern?: RegExp;
    errorMessage?: string;
    insideObject?: any;
    object?: boolean;
    array?: boolean;
    arrayIndex?: number;
}

interface ConfirmDualActionModalProps {
    open: boolean;
    onActionOne: () => void;
    onActionTwo: () => void;
    onClose: () => void;
    title?: string;
    message?: string;
    icon?: React.ReactNode;
    iconBgClassName?: string;
    iconColorClassName?: string;
    actionOneText?: string;
    actionTwoText?: string;
}
