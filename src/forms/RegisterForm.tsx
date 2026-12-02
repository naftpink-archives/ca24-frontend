import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import FormInputComponent from "../components/FormInputComponent";
import SubmitButtonComponent from "../components/SubmitButtonComponent";
import AlertComponent from "../components/AlertComponent";
import { ApiError, request } from "../utils/api";

const RegisterForm: React.FC = () => {
    const [t] = useTranslation();
    const navigate = useNavigate();
    const [error, setError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        password2: "",
    });

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setFormData((previous) => ({ ...previous, [name]: value }));
    };

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        setError(null);
        if (formData.password !== formData.password2) {
            setError(t("forms.passwords_do_not_match"));
            return;
        }
        setSubmitting(true);
        try {
            await request("auth", "/register/", {
                body: {
                    username: formData.username,
                    email: formData.email,
                    password: formData.password,
                },
                authenticated: false,
            });
            navigate("/login");
        } catch (err) {
            setError(
                err instanceof ApiError
                    ? err.message
                    : t("errors.common.error"),
            );
            setSubmitting(false);
        }
    };

    return (
        <>
            {error && (
                <AlertComponent title={t("errors.common.error")} text={error} />
            )}
            <div className="mx-auto mt-2 w-full max-w-md rounded-3xl bg-surface p-6 text-center sm:p-8">
                <h1 className="text-2xl font-extrabold">
                    {t("register_form.text")}
                </h1>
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
                        required={true}
                    />
                    <FormInputComponent
                        type="password"
                        text={t("forms.repeat_password")}
                        name="password2"
                        onChange={handleInputChange}
                        minLength={8}
                        required={true}
                    />
                    <SubmitButtonComponent
                        text={t("register_form.button_text")}
                        disabled={submitting}
                    />
                </form>
            </div>
        </>
    );
};

export default RegisterForm;
