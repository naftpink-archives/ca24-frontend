import React from "react";

const FormInputComponent = (props: {
    type: string;
    text: string;
    name: string;
    onChange: React.ChangeEventHandler<HTMLInputElement>;
    minLength?: number;
    maxLength?: number;
    min?: number;
    max?: number;
    step?: number | string;
    default_value?: string | number;
    value?: string | number;
    required?: boolean;
}) => {
    return (
        <div className="mb-3">
            <input
                className="h-14 w-full rounded-2xl border-2 border-amber-300 bg-raised px-4 text-ink placeholder:text-muted"
                type={props.type}
                name={props.name}
                id={props.name}
                placeholder={props.text}
                minLength={props.minLength}
                maxLength={props.maxLength}
                min={props.min}
                max={props.max}
                step={props.step}
                onChange={props.onChange}
                defaultValue={props.default_value}
                value={props.value}
                required={props.required}
            />
        </div>
    );
};

export default FormInputComponent;
