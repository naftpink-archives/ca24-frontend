import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useUser } from "../contexts/UserContext";
import SubmitButtonComponent from "../components/SubmitButtonComponent";
import FormInputComponent from "../components/FormInputComponent";
import AlertComponent from "../components/AlertComponent";
import { ApiError, request } from "../utils/api";

// Once login succeeds the router redirects away from /login on its own.
const LoginForm: React.FC = () => {
    const [t] = useTranslation();
    const { login } = useUser();
    const [formData, setFormData] = useState({ username: "", password: "" });
    const [error, setError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setFormData((previous) => ({ ...previous, [name]: value }));
    };

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        setError(null);
        setSubmitting(true);
        try {
            const { token } = await request<{ token: string }>(
                "auth",
                "/login/",
                { body: formData, authenticated: false },
            );
            await login(token);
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
                    {t("login_form.text")}
                </h1>
                <form
                    onSubmit={handleSubmit}
                    className="mx-auto mt-4 w-full max-w-sm text-left"
                >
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
                    <SubmitButtonComponent
                        text={t("login_form.button_text")}
                        disabled={submitting}
                    />
                </form>
            </div>
        </>
    );
};

export default LoginForm;
