import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import constance_variables from "../utils/constance_variables";
import { useNavigate } from "react-router-dom";
import FormInputComponent from "../components/FormInputComponent";
import SubmitButtonComponent from "../components/SubmitButtonComponent";
import AlertComponent from "../components/AlertComponent";

const timeout = constance_variables.timeout;

const RegisterForm: React.FC = () => {
    const [t] = useTranslation();
    const navigate = useNavigate();
    const [error, setError] = useState(false);
    const [text, setText] = useState("");
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        password2: "",
    });

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setFormData((prevFormData) => ({
            ...prevFormData,
            [name]: value,
        }));
    };

    const handleSubmit = (event: React.FormEvent) => {
        setError(false);
        setText("");
        event.preventDefault();
        if (formData.password !== formData.password2) {
            return;
        }
        const postData = {
            username: formData.username,
            email: formData.email,
            password: formData.password,
        };
        fetch(`${process.env.PUBLIC_API_URL}/register/`, {
            method: "POST",
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            body: JSON.stringify(postData),
        }).then((response: Response) => {
            if (!response.ok) {
                setText("Error!");
                setError(true);
                return;
            }
            const json_resp = response.json();
            json_resp.then((respData) => {
                if (respData.message) {
                    setTimeout(() => {
                        navigate("/login");
                    }, timeout);
                }
            });
        });
    };

    return (
        <>
            {error && (
                <AlertComponent text={text} title={t("errors.common.error")} />
            )}
            <div className="text-center justify-center">
                <p className="mt-2">{t("register_form.text")}</p>
                <form
                    onSubmit={handleSubmit}
                    className="mx-auto mt-4 w-full max-w-sm text-left"
                >
                    <FormInputComponent
                        type="email"
                        text={t("forms.email_address")}
                        name="email"
                        onChange={handleInputChange}
                        required={true}
                    />
                    <FormInputComponent
                        type="text"
                        text={t("forms.username")}
                        name="username"
                        onChange={handleInputChange}
                        minLength={2}
                        maxLength={10}
                        required={true}
                    />
                    <FormInputComponent
                        type="password"
                        text={t("forms.password")}
                        name="password"
                        onChange={handleInputChange}
                        minLength={8}
                        maxLength={20}
                        required={true}
                    />
                    <FormInputComponent
                        type="password"
                        text={t("forms.repeat_password")}
                        name="password2"
                        onChange={handleInputChange}
                        minLength={8}
                        maxLength={20}
                        required={true}
                    />
                    <br />
                    <SubmitButtonComponent
                        text={t("register_form.button_text")}
                    />
                </form>
            </div>
        </>
    );
};

export default RegisterForm;
