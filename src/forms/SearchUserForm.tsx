import { useTranslation } from "react-i18next";
import React, { useState } from "react";
import FormInputComponent from "../components/FormInputComponent";
import SubmitButtonComponent from "../components/SubmitButtonComponent";
import AlertComponent from "../components/AlertComponent";
import { UserInt, useUser } from "../contexts/UserContext";
import { ApiError, request } from "../utils/api";

const DURATIONS_HOURS = [1, 24, 168, 720] as const;

// Admin tool: look a user up by name, set their balance and ban or unban them.
const SearchUserForm: React.FC = () => {
    const [t] = useTranslation();
    const { user: currentUser, setUser: setCurrentUser } = useUser();
    const [username, setUsername] = useState("");
    const [found, setFound] = useState<UserInt | null>(null);
    const [balance, setBalance] = useState(0);
    const [banReason, setBanReason] = useState("");
    const [banHours, setBanHours] = useState("permanent");
    const [message, setMessage] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const fail = (err: unknown) =>
        setError(
            err instanceof ApiError ? err.message : t("errors.common.error"),
        );

    const lookUp = async (name: string) => {
        const data = await request<UserInt>(
            "auth",
            `/get_user/${encodeURIComponent(name)}`,
        );
        setFound(data);
        setBalance(data.balance);
    };

    const handleSearch = async (event: React.FormEvent) => {
        event.preventDefault();
        setError(null);
        setMessage(null);
        try {
            await lookUp(username);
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
            setFound((previous) => ({ ...data.user, ban: previous?.ban }));
            setMessage(data.message ?? null);
            if (currentUser && data.user.id === currentUser.id) {
                setCurrentUser(data.user);
            }
        } catch (err) {
            fail(err);
        }
    };

    const handleBan = async (event: React.FormEvent) => {
        event.preventDefault();
        setError(null);
        try {
            const body: Record<string, unknown> = {
                username,
                reason: banReason,
            };
            if (banHours !== "permanent") {
                body.duration_hours = Number(banHours);
            }
            const data = await request<{ message: string }>("auth", "/bans/", {
                body,
            });
            setMessage(data.message);
            setBanReason("");
            await lookUp(username);
        } catch (err) {
            fail(err);
        }
    };

    const handleLiftBan = async () => {
        if (!found?.ban) return;
        setError(null);
        try {
            const data = await request<{ message: string }>(
                "auth",
                `/bans/${found.ban.id}/`,
                { method: "DELETE" },
            );
            setMessage(data.message);
            await lookUp(username);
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

                    {found.ban ? (
                        <div className="mx-auto mt-8 w-full max-w-sm rounded-2xl border-2 border-red-500 bg-red-500/10 p-4">
                            <p className="font-bold">
                                {found.ban.expires
                                    ? `${t("admin_dashboard.banned_until")} ${new Date(found.ban.expires * 1000).toLocaleString()}`
                                    : t("admin_dashboard.banned_permanently")}
                            </p>
                            <p className="mt-1">{found.ban.reason}</p>
                            <button
                                type="button"
                                onClick={handleLiftBan}
                                className="mt-4 h-12 w-full rounded-2xl bg-raised font-semibold"
                            >
                                {t("admin_dashboard.lift_ban")}
                            </button>
                        </div>
                    ) : (
                        !found.admin && (
                            <form
                                onSubmit={handleBan}
                                className="mx-auto mt-8 w-full max-w-sm text-left"
                            >
                                <h2 className="mb-3 text-center text-xl font-bold">
                                    {t("admin_dashboard.ban_user")}
                                </h2>
                                <FormInputComponent
                                    type="text"
                                    text={t("admin_dashboard.ban_reason")}
                                    name="reason"
                                    onChange={(event) =>
                                        setBanReason(event.target.value)
                                    }
                                    minLength={3}
                                    maxLength={200}
                                    required={true}
                                />
                                <select
                                    aria-label={t(
                                        "admin_dashboard.ban_duration",
                                    )}
                                    value={banHours}
                                    onChange={(event) =>
                                        setBanHours(event.target.value)
                                    }
                                    className="mb-3 h-14 w-full rounded-2xl border-2 border-amber-300 bg-raised px-4 text-ink"
                                >
                                    {DURATIONS_HOURS.map((hours) => (
                                        <option key={hours} value={hours}>
                                            {t(
                                                `admin_dashboard.duration_${hours}`,
                                            )}
                                        </option>
                                    ))}
                                    <option value="permanent">
                                        {t(
                                            "admin_dashboard.duration_permanent",
                                        )}
                                    </option>
                                </select>
                                <SubmitButtonComponent
                                    text={t("admin_dashboard.ban_user")}
                                />
                            </form>
                        )
                    )}
                </>
            )}
            {message && <p className="mt-4 text-center">{message}</p>}
        </div>
    );
};

export default SearchUserForm;
