import React from "react";

const FormInputComponent = (props: {
    type: string;
    text: string;
    name: string;
    onChange: React.ChangeEventHandler<HTMLInputElement>;
}) => {
    return (
        <>
            <br />
            <input
                className="w-96 h-16 bg-neutral-900 rounded-2xl"
                type={props.type}
                name={props.name}
                id={props.name}
                placeholder={props.text}
                onChange={props.onChange}
            />
        </>
    );
};

export default FormInputComponent;
