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
}) => {
    return (
        <>
            <br />
            <input
                className="w-96 h-16 bg-neutral-900 rounded-2xl border-amber-300 border-2 mb-3 p-4"
                type={props.type}
                name={props.name}
                id={props.name}
                placeholder={props.text}
                minLength={props.minLength}
                maxLength={props.maxLength}
                min={props.min}
                max={props.max}
                onChange={props.onChange}
            />
        </>
    );
};

export default FormInputComponent;
