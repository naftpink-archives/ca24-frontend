import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useUser } from "../contexts/UserContext";
import { useRequiredUser } from "../hooks/useRequiredUser";
import SubmitButtonComponent from "../components/SubmitButtonComponent";
import FormInputComponent from "../components/FormInputComponent";
import AlertComponent from "../components/AlertComponent";
import { ApiError, request } from "../utils/api";
import { UserInt } from "../contexts/UserContext";

const UpdateUserForm: React.FC = () => {
    const [t] = useTranslation();
    const user = useRequiredUser();
    const { setUser } = useUser();
    const [draft, setDraft] = useState({
        email: user.email,
        username: user.username,
    });
    const [error, setError] = useState<string | null>(null);
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);

    const unchanged =
        draft.username === user.username && draft.email === user.email;

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setDraft((previous) => ({ ...previous, [name]: value }));
    };

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        setError(null);
        setSaved(false);
        setSaving(true);
        try {
            const data = await request<{ new_info: UserInt }>(
                "auth",
                "/update_user/",
                { method: "PUT", body: draft },
            );
            setUser(data.new_info);
            setSaved(true);
        } catch (err) {
            setError(
                err instanceof ApiError
                    ? err.message
                    : t("errors.common.error"),
            );
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="mx-auto mt-2 w-full max-w-md rounded-3xl bg-surface p-6 text-center sm:p-8">
            {error && (
                <AlertComponent title={t("errors.common.error")} text={error} />
            )}
            <h1 className="text-2xl font-extrabold">
                {t("user_dashboard.update_info")}
            </h1>
            <form
                onSubmit={handleSubmit}
                className="mx-auto mt-4 w-full max-w-sm text-left"
            >
                <FormInputComponent
                    type="text"
                    name="username"
                    onChange={handleInputChange}
                    default_value={user.username}
                    minLength={2}
                    maxLength={10}
                    text={t("forms.username")}
                    required={true}
                />
                <FormInputComponent
                    type="email"
                    name="email"
                    onChange={handleInputChange}
                    default_value={user.email}
                    text={t("forms.email_address")}
                    required={true}
                />
                {saved && (
                    <p className="mb-3 text-center text-green-500">
                        {t("user_dashboard.saved")}
                    </p>
                )}
                <SubmitButtonComponent
                    text={t("user_dashboard.update_button")}
                    disabled={unchanged || saving}
                />
            </form>
        </div>
    );
};

export default UpdateUserForm;
