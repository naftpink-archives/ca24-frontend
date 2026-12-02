import React from "react";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import PanelComponent from "../../components/PanelComponent";
import RoundsListComponent from "../../components/RoundsListComponent";
import StatCardComponent from "../../components/StatCardComponent";
import { useApi } from "../../hooks/useApi";
import { useRequiredUser } from "../../hooks/useRequiredUser";
import { request } from "../../utils/api";
import {
    formatCoins,
    formatDate,
    formatSigned,
    netResult,
    winRate,
} from "../../utils/format";
import { RoundInfo, Totals } from "../../utils/types";

const UserDashboardPage: React.FC = () => {
    const { t } = useTranslation();
    const user = useRequiredUser();

    // Refetch whenever the balance changes, i.e. after a round is played.
    const key = String(user.balance);
    const stats = useApi(() => request<Totals>("auth", "/stats/"), key);
    const rounds = useApi(
        () => request<RoundInfo[]>("auth", "/rounds/?limit=10"),
        key,
    );

    const net = stats.data ? netResult(stats.data) : 0;

    return (
        <>
            <Helmet>
                <title>Aneta24 - {t("user_dashboard.panel_name")}</title>
            </Helmet>

            <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                    <h1 className="text-3xl font-extrabold sm:text-4xl">
                        {t("dashboard.greeting", { name: user.username })}
                    </h1>
                    <p className="text-muted">
                        {t("dashboard.member_since", {
                            date: formatDate(user.created_at),
                        })}
                    </p>
                </div>
                <Link
                    to="/games/roulette"
                    className="rounded-2xl bg-green-500 px-6 py-3 font-bold text-neutral-900 transition-colors hover:bg-green-400"
                >
                    {t("dashboard.play_now")}
                </Link>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
                <div className="rounded-3xl bg-gradient-to-br from-yellow-400 to-orange-500 p-5 text-neutral-900 col-span-2 lg:col-span-1">
                    <p className="text-sm font-semibold opacity-80">
                        {t("dashboard.balance")}
                    </p>
                    <p className="mt-1 break-words text-4xl font-extrabold">
                        {formatCoins(user.balance)}
                    </p>
                    <p className="text-sm font-semibold opacity-80">
                        {t("dashboard.coins")}
                    </p>
                </div>
                <StatCardComponent
                    label={t("dashboard.rounds_played")}
                    value={stats.data ? String(stats.data.rounds) : "-"}
                />
                <StatCardComponent
                    label={t("dashboard.win_rate")}
                    value={stats.data ? `${winRate(stats.data)}%` : "-"}
                />
                <StatCardComponent
                    label={t("dashboard.net_result")}
                    value={stats.data ? formatSigned(net) : "-"}
                    tone={
                        net > 0 ? "positive" : net < 0 ? "negative" : "neutral"
                    }
                />
            </div>

            <div className="mt-4 grid items-start gap-4 lg:grid-cols-[2fr_1fr]">
                <PanelComponent
                    title={t("dashboard.recent_rounds")}
                    loading={rounds.loading && !rounds.data}
                    error={rounds.error}
                    onRetry={rounds.reload}
                >
                    <RoundsListComponent rounds={rounds.data ?? []} />
                </PanelComponent>

                <PanelComponent
                    title={t("dashboard.profile")}
                    action={
                        <Link
                            to="/dashboard/update_info"
                            className="text-sm font-semibold text-accent hover:underline"
                        >
                            {t("dashboard.edit_profile")}
                        </Link>
                    }
                >
                    <dl className="space-y-3">
                        <div>
                            <dt className="text-sm text-muted">
                                {t("forms.username")}
                            </dt>
                            <dd className="break-words font-semibold">
                                {user.username}
                            </dd>
                        </div>
                        <div>
                            <dt className="text-sm text-muted">
                                {t("forms.email_address")}
                            </dt>
                            <dd className="break-all font-semibold">
                                {user.email}
                            </dd>
                        </div>
                    </dl>
                </PanelComponent>
            </div>
        </>
    );
};

export default UserDashboardPage;
