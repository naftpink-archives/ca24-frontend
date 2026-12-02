import React from "react";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import PanelComponent from "../../components/PanelComponent";
import StatCardComponent from "../../components/StatCardComponent";
import { useApi } from "../../hooks/useApi";
import { request } from "../../utils/api";
import { BanInfo } from "../../utils/ban";
import { formatCoins, formatDateTime, formatSigned } from "../../utils/format";
import { Overview } from "../../utils/types";

const AdminDashboardPage: React.FC = () => {
    const { t } = useTranslation();
    const overview = useApi(() => request<Overview>("auth", "/overview/"), "o");
    const bans = useApi(() => request<BanInfo[]>("auth", "/bans/"), "b");

    const day = overview.data?.last_24h;
    const total = overview.data?.total;
    const dash = "-";

    const liftBan = async (ban: BanInfo) => {
        await request("auth", `/bans/${ban.id}/`, { method: "DELETE" });
        bans.reload();
        overview.reload();
    };

    return (
        <>
            <Helmet>
                <title>Aneta24 - {t("admin_dashboard.panel_name")}</title>
            </Helmet>

            <div className="flex flex-wrap items-end justify-between gap-3">
                <h1 className="text-3xl font-extrabold sm:text-4xl">
                    {t("admin_dashboard.panel_name")}
                </h1>
                <Link
                    to="/admin/users"
                    className="rounded-2xl bg-yellow-400 px-6 py-3 font-bold text-neutral-900 transition-colors hover:bg-yellow-300"
                >
                    {t("admin_dashboard.user_manager")}
                </Link>
            </div>

            {overview.error && (
                <p role="alert" className="mt-4 text-red-500">
                    {overview.error}
                </p>
            )}

            <h2 className="mb-3 mt-6 text-sm font-semibold uppercase tracking-wide text-muted">
                {t("admin_dashboard.last_24h")}
            </h2>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                <StatCardComponent
                    label={t("admin_dashboard.players")}
                    value={overview.data ? String(overview.data.users) : dash}
                    hint={
                        overview.data
                            ? t("admin_dashboard.new_players", {
                                  count: overview.data.new_users_24h,
                              })
                            : undefined
                    }
                />
                <StatCardComponent
                    label={t("admin_dashboard.active_bans")}
                    value={
                        overview.data ? String(overview.data.active_bans) : dash
                    }
                    tone={overview.data?.active_bans ? "negative" : "neutral"}
                />
                <StatCardComponent
                    label={t("admin_dashboard.rounds")}
                    value={day ? String(day.rounds) : dash}
                    hint={
                        day
                            ? t("admin_dashboard.wins", { count: day.wins })
                            : undefined
                    }
                />
                <StatCardComponent
                    label={t("admin_dashboard.house_profit")}
                    value={day ? formatSigned(day.house_profit) : dash}
                    tone={
                        !day || day.house_profit === 0
                            ? "neutral"
                            : day.house_profit > 0
                              ? "positive"
                              : "negative"
                    }
                    hint={
                        day
                            ? t("admin_dashboard.wagered_paid", {
                                  wagered: formatCoins(day.wagered),
                                  paid: formatCoins(day.paid_out),
                              })
                            : undefined
                    }
                />
            </div>

            <div className="mt-4 grid items-start gap-4 lg:grid-cols-[2fr_1fr]">
                <PanelComponent
                    title={t("admin_dashboard.active_bans")}
                    loading={bans.loading && !bans.data}
                    error={bans.error}
                    onRetry={bans.reload}
                >
                    {bans.data && bans.data.length === 0 ? (
                        <p className="py-4 text-center text-muted">
                            {t("admin_dashboard.no_active_bans")}
                        </p>
                    ) : (
                        <ul className="divide-y divide-ink/10">
                            {bans.data?.map((ban) => (
                                <li
                                    key={ban.id}
                                    className="flex flex-wrap items-center justify-between gap-3 py-3"
                                >
                                    <div className="min-w-0">
                                        <p className="font-semibold">
                                            {ban.username}
                                        </p>
                                        <p className="break-words text-sm text-muted">
                                            {ban.reason}
                                        </p>
                                        <p className="text-xs text-muted">
                                            {ban.expires
                                                ? `${t("admin_dashboard.banned_until")} ${formatDateTime(ban.expires)}`
                                                : t(
                                                      "admin_dashboard.banned_permanently",
                                                  )}
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => void liftBan(ban)}
                                        className="rounded-xl bg-raised px-4 py-2 text-sm font-semibold hover:brightness-110"
                                    >
                                        {t("admin_dashboard.lift_ban")}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </PanelComponent>

                <PanelComponent
                    title={t("admin_dashboard.all_time")}
                    loading={overview.loading && !overview.data}
                >
                    {total && (
                        <dl className="space-y-3">
                            {[
                                [
                                    t("admin_dashboard.rounds"),
                                    String(total.rounds),
                                ],
                                [
                                    t("admin_dashboard.wagered"),
                                    formatCoins(total.wagered),
                                ],
                                [
                                    t("admin_dashboard.paid_out"),
                                    formatCoins(total.paid_out),
                                ],
                                [
                                    t("admin_dashboard.house_profit"),
                                    formatSigned(total.house_profit),
                                ],
                            ].map(([label, value]) => (
                                <div
                                    key={label}
                                    className="flex items-baseline justify-between gap-4"
                                >
                                    <dt className="text-muted">{label}</dt>
                                    <dd className="font-bold">{value}</dd>
                                </div>
                            ))}
                        </dl>
                    )}
                </PanelComponent>
            </div>
        </>
    );
};

export default AdminDashboardPage;
