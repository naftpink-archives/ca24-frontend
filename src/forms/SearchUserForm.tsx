import { useTranslation } from "react-i18next";
import React, { useState } from "react";
import FormInputComponent from "../components/FormInputComponent";
import SubmitButtonComponent from "../components/SubmitButtonComponent";
import AlertComponent from "../components/AlertComponent";
import { UserInt, useUser } from "../contexts/UserContext";
import { ApiError, request } from "../utils/api";

// Admin tool: look a user up by name and set their balance.
const SearchUserForm: React.FC = () => {
    const [t] = useTranslation();
    const { user: currentUser, setUser: setCurrentUser } = useUser();
    const [username, setUsername] = useState("");
    const [found, setFound] = useState<UserInt | null>(null);
    const [balance, setBalance] = useState(0);
    const [message, setMessage] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const fail = (err: unknown) =>
        setError(
            err instanceof ApiError ? err.message : t("errors.common.error"),
        );

    const handleSearch = async (event: React.FormEvent) => {
        event.preventDefault();
        setError(null);
        setMessage(null);
        try {
            const data = await request<UserInt>(
                "auth",
                `/get_user/${encodeURIComponent(username)}`,
            );
            setFound(data);
            setBalance(data.balance);
        } catch (err) {
            setFound(null);
            fail(err);
        }
    };

    const handleBalance = async (event: React.FormEvent) => {
        event.preventDefault();
        setError(null);
        try {
            const data = await request<{ message?: string; user: UserInt }>(
                "auth",
                "/manage_balance/",
                { body: { username, balance } },
            );
            setFound(data.user);
            setMessage(data.message ?? null);
            if (currentUser && data.user.id === currentUser.id) {
                setCurrentUser(data.user);
            }
        } catch (err) {
            fail(err);
        }
    };

    return (
        <div className="text-center">
            {error && (
                <AlertComponent title={t("errors.common.error")} text={error} />
            )}
            <form
                onSubmit={handleSearch}
                className="mx-auto mt-4 w-full max-w-sm text-left"
            >
                <FormInputComponent
                    type="text"
                    text={t("forms.username")}
                    name="username"
                    onChange={(event) => setUsername(event.target.value)}
                    minLength={2}
                    maxLength={10}
                    required={true}
                />
                <SubmitButtonComponent
                    text={t("admin_dashboard.send_button")}
                />
            </form>
            {found && (
                <>
                    <p className="mt-6">
                        {t("admin_dashboard.current_balance")}: {found.balance}
                    </p>
                    <form
                        onSubmit={handleBalance}
                        className="mx-auto mt-4 w-full max-w-sm text-left"
                    >
                        <FormInputComponent
                            type="number"
                            text={t("admin_dashboard.balance")}
                            default_value={found.balance}
                            name="balance"
                            onChange={(event) =>
                                setBalance(event.target.valueAsNumber)
                            }
                            required={true}
                        />
                        <SubmitButtonComponent
                            text={t("admin_dashboard.send_button")}
                        />
                    </form>
                </>
            )}
            {message && <p className="mt-4 text-center">{message}</p>}
        </div>
    );
};

export default SearchUserForm;
