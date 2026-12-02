import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { UserInt, useUser } from "../../contexts/UserContext";
import { useApi } from "../../hooks/useApi";
import { ApiError, request } from "../../utils/api";
import {
    formatCoins,
    formatDate,
    formatDateTime,
    formatSigned,
    netResult,
    winRate,
} from "../../utils/format";
import { RoundInfo, Totals } from "../../utils/types";
import PanelComponent from "../PanelComponent";
import RoundsListComponent from "../RoundsListComponent";

const DURATIONS_HOURS = [1, 24, 168, 720] as const;

const inputClasses =
    "h-12 w-full rounded-2xl border-2 border-amber-300 bg-raised px-4 text-ink placeholder:text-muted";
const buttonClasses =
    "h-12 rounded-2xl bg-gradient-to-l from-yellow-500 to-orange-400 px-6 font-semibold text-neutral-900 transition hover:brightness-110 disabled:opacity-60";

// Everything an admin can see and do for one player: balance, bans, history.
const UserDetailPanel: React.FC<{
    username: string;
    /** Called after something changed, so the list can refresh. */
    onChanged: () => void;
}> = ({ username, onChanged }) => {
    const { t } = useTranslation();
    const { user: me, setUser: setMe } = useUser();
    const path = encodeURIComponent(username);

    const profile = useApi(
        () => request<UserInt>("auth", `/get_user/${path}`),
        username,
    );
    const stats = useApi(
        () => request<Totals>("auth", `/stats/?username=${path}`),
        username,
    );
    const rounds = useApi(
        () => request<RoundInfo[]>("auth", `/rounds/?username=${path}&limit=8`),
        username,
    );

    const [balance, setBalance] = useState("");
    const [reason, setReason] = useState("");
    const [hours, setHours] = useState("permanent");
    const [message, setMessage] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);

    const user = profile.data;

    // Run an admin action, then refresh what it affects.
    const act = async (action: () => Promise<string | undefined>) => {
        setError(null);
        setMessage(null);
        setBusy(true);
        try {
            setMessage((await action()) ?? null);
            profile.reload();
            onChanged();
        } catch (err) {
            setError(
                err instanceof ApiError
                    ? err.message
                    : t("errors.common.error"),
            );
        } finally {
            setBusy(false);
        }
    };

    const saveBalance = (event: React.FormEvent) => {
        event.preventDefault();
        void act(async () => {
            const data = await request<{ message: string; user: UserInt }>(
                "auth",
                "/manage_balance/",
                { body: { username, balance: Number(balance) } },
            );
            if (me && data.user.id === me.id) setMe(data.user);
            setBalance("");
            return data.message;
        });
    };

    const ban = (event: React.FormEvent) => {
        event.preventDefault();
        void act(async () => {
            const body: Record<string, unknown> = { username, reason };
            if (hours !== "permanent") body.duration_hours = Number(hours);
            const data = await request<{ message: string }>("auth", "/bans/", {
                body,
            });
            setReason("");
            return data.message;
        });
    };

    const liftBan = () => {
        if (!user?.ban) return;
        void act(async () => {
            const data = await request<{ message: string }>(
                "auth",
                `/bans/${user.ban!.id}/`,
                { method: "DELETE" },
            );
            return data.message;
        });
    };

    return (
        <div className="space-y-4">
            <PanelComponent
                title={username}
                loading={profile.loading && !user}
                error={profile.error}
                onRetry={profile.reload}
            >
                {user && (
                    <>
                        <p className="break-all text-sm text-muted">
                            {user.email}
                        </p>
                        <p className="text-sm text-muted">
                            {t("dashboard.member_since", {
                                date: formatDate(user.created_at),
                            })}
                        </p>

                        <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                            <div className="rounded-2xl bg-raised p-3">
                                <p className="text-xs text-muted">
                                    {t("dashboard.balance")}
                                </p>
                                <p className="font-bold">
                                    {formatCoins(user.balance)}
                                </p>
                            </div>
                            <div className="rounded-2xl bg-raised p-3">
                                <p className="text-xs text-muted">
                                    {t("dashboard.win_rate")}
                                </p>
                                <p className="font-bold">
                                    {stats.data
                                        ? `${winRate(stats.data)}%`
                                        : "-"}
                                </p>
                            </div>
                            <div className="rounded-2xl bg-raised p-3">
                                <p className="text-xs text-muted">
                                    {t("dashboard.net_result")}
                                </p>
                                <p className="font-bold">
                                    {stats.data
                                        ? formatSigned(netResult(stats.data))
                                        : "-"}
                                </p>
                            </div>
                        </div>

                        {error && (
                            <p role="alert" className="mt-4 text-red-500">
                                {error}
                            </p>
                        )}
                        {message && <p className="mt-4">{message}</p>}

                        <form
                            onSubmit={saveBalance}
                            className="mt-5 flex gap-2"
                        >
                            <input
                                type="number"
                                min={0}
                                step="any"
                                required
                                value={balance}
                                onChange={(event) =>
                                    setBalance(event.target.value)
                                }
                                placeholder={t("admin_dashboard.new_balance")}
                                aria-label={t("admin_dashboard.new_balance")}
                                className={inputClasses}
                            />
                            <button
                                type="submit"
                                disabled={busy}
                                className={buttonClasses}
                            >
                                {t("admin_dashboard.save")}
                            </button>
                        </form>

                        {user.ban ? (
                            <div className="mt-5 rounded-2xl border-2 border-red-500 bg-red-500/10 p-4">
                                <p className="font-bold">
                                    {user.ban.expires
                                        ? `${t("admin_dashboard.banned_until")} ${formatDateTime(user.ban.expires)}`
                                        : t(
                                              "admin_dashboard.banned_permanently",
                                          )}
                                </p>
                                <p className="mt-1 break-words">
                                    {user.ban.reason}
                                </p>
                                <button
                                    type="button"
                                    onClick={liftBan}
                                    disabled={busy}
                                    className="mt-3 h-12 w-full rounded-2xl bg-raised font-semibold disabled:opacity-60"
                                >
                                    {t("admin_dashboard.lift_ban")}
                                </button>
                            </div>
                        ) : (
                            !user.admin && (
                                <form onSubmit={ban} className="mt-5 space-y-2">
                                    <h3 className="font-bold">
                                        {t("admin_dashboard.ban_user")}
                                    </h3>
                                    <input
                                        type="text"
                                        required
                                        minLength={3}
                                        maxLength={200}
                                        value={reason}
                                        onChange={(event) =>
                                            setReason(event.target.value)
                                        }
                                        placeholder={t(
                                            "admin_dashboard.ban_reason",
                                        )}
                                        aria-label={t(
                                            "admin_dashboard.ban_reason",
                                        )}
                                        className={inputClasses}
                                    />
                                    <div className="flex gap-2">
                                        <select
                                            value={hours}
                                            onChange={(event) =>
                                                setHours(event.target.value)
                                            }
                                            aria-label={t(
                                                "admin_dashboard.ban_duration",
                                            )}
                                            className={inputClasses}
                                        >
                                            {DURATIONS_HOURS.map((value) => (
                                                <option
                                                    key={value}
                                                    value={value}
                                                >
                                                    {t(
                                                        `admin_dashboard.duration_${value}`,
                                                    )}
                                                </option>
                                            ))}
                                            <option value="permanent">
                                                {t(
                                                    "admin_dashboard.duration_permanent",
                                                )}
                                            </option>
                                        </select>
                                        <button
                                            type="submit"
                                            disabled={busy}
                                            className="h-12 shrink-0 rounded-2xl bg-red-500 px-6 font-semibold text-white transition hover:bg-red-400 disabled:opacity-60"
                                        >
                                            {t("admin_dashboard.ban_user")}
                                        </button>
                                    </div>
                                </form>
                            )
                        )}
                    </>
                )}
            </PanelComponent>

            <PanelComponent
                title={t("dashboard.recent_rounds")}
                loading={rounds.loading && !rounds.data}
                error={rounds.error}
                onRetry={rounds.reload}
            >
                <RoundsListComponent rounds={rounds.data ?? []} />
            </PanelComponent>
        </div>
    );
};

export default UserDetailPanel;
