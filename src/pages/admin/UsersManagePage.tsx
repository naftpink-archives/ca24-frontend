import React, { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import UserDetailPanel from "../../components/admin/UserDetailPanel";
import PanelComponent from "../../components/PanelComponent";
import { useApi } from "../../hooks/useApi";
import { request } from "../../utils/api";
import { formatCoins } from "../../utils/format";
import { UserPage } from "../../utils/types";

const PAGE_SIZE = 10;

const UsersManagePage: React.FC = () => {
    const { t } = useTranslation();
    const [search, setSearch] = useState("");
    const [query, setQuery] = useState("");
    const [page, setPage] = useState(1);
    const [selected, setSelected] = useState<string | null>(null);
    const detailRef = useRef<HTMLDivElement>(null);

    // On a phone the details sit below the list, so bring them into view.
    useEffect(() => {
        if (selected && window.matchMedia("(max-width: 1023px)").matches) {
            detailRef.current?.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        }
    }, [selected]);

    // Wait for a pause in typing before searching.
    useEffect(() => {
        const timer = setTimeout(() => {
            setQuery(search.trim());
            setPage(1);
        }, 300);
        return () => clearTimeout(timer);
    }, [search]);

    const users = useApi(
        () =>
            request<UserPage>(
                "auth",
                `/users/?search=${encodeURIComponent(query)}&page=${page}&page_size=${PAGE_SIZE}`,
            ),
        `${query}|${page}`,
    );

    return (
        <>
            <Helmet>
                <title>Aneta24 - {t("admin_dashboard.user_manager")}</title>
            </Helmet>

            <h1 className="text-3xl font-extrabold sm:text-4xl">
                {t("admin_dashboard.user_manager")}
            </h1>

            <div className="mt-6 grid items-start gap-4 lg:grid-cols-[3fr_2fr]">
                <PanelComponent
                    title={t("admin_dashboard.players")}
                    loading={users.loading && !users.data}
                    error={users.error}
                    onRetry={users.reload}
                    action={
                        users.data && (
                            <span className="text-sm text-muted">
                                {users.data.count}
                            </span>
                        )
                    }
                >
                    <input
                        type="search"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder={t("admin_dashboard.search_players")}
                        aria-label={t("admin_dashboard.search_players")}
                        className="mb-4 h-12 w-full rounded-2xl border-2 border-amber-300 bg-raised px-4 text-ink placeholder:text-muted"
                    />

                    {users.data && users.data.results.length === 0 ? (
                        <p className="py-4 text-center text-muted">
                            {t("admin_dashboard.no_players")}
                        </p>
                    ) : (
                        <ul className="divide-y divide-ink/10">
                            {users.data?.results.map((user) => (
                                <li key={user.id}>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setSelected(user.username)
                                        }
                                        aria-pressed={
                                            selected === user.username
                                        }
                                        className={`grid w-full grid-cols-[1fr_auto] items-center gap-x-4 rounded-xl px-3 py-3 text-left transition-colors hover:bg-raised ${
                                            selected === user.username
                                                ? "bg-raised"
                                                : ""
                                        }`}
                                    >
                                        <span className="min-w-0">
                                            <span className="flex flex-wrap items-center gap-2 font-semibold">
                                                {user.username}
                                                {user.admin && (
                                                    <span className="rounded-full bg-accent/20 px-2 py-0.5 text-xs text-accent">
                                                        {t(
                                                            "admin_dashboard.admin",
                                                        )}
                                                    </span>
                                                )}
                                                {user.ban && (
                                                    <span className="rounded-full bg-red-500/20 px-2 py-0.5 text-xs text-red-500">
                                                        {t(
                                                            "admin_dashboard.banned",
                                                        )}
                                                    </span>
                                                )}
                                            </span>
                                            <span className="block truncate text-sm text-muted">
                                                {user.email}
                                            </span>
                                        </span>
                                        <span className="text-right font-bold">
                                            {formatCoins(user.balance)}
                                        </span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}

                    {users.data && users.data.pages > 1 && (
                        <div className="mt-4 flex items-center justify-between gap-3 text-sm">
                            <button
                                type="button"
                                disabled={users.data.page <= 1}
                                onClick={() => setPage(users.data!.page - 1)}
                                className="rounded-xl bg-raised px-4 py-2 font-semibold disabled:opacity-40"
                            >
                                {t("admin_dashboard.previous")}
                            </button>
                            <span className="text-muted">
                                {t("admin_dashboard.page_of", {
                                    page: users.data.page,
                                    pages: users.data.pages,
                                })}
                            </span>
                            <button
                                type="button"
                                disabled={users.data.page >= users.data.pages}
                                onClick={() => setPage(users.data!.page + 1)}
                                className="rounded-xl bg-raised px-4 py-2 font-semibold disabled:opacity-40"
                            >
                                {t("admin_dashboard.next")}
                            </button>
                        </div>
                    )}
                </PanelComponent>

                <div ref={detailRef} className="scroll-mt-4">
                    {selected ? (
                        <UserDetailPanel
                            key={selected}
                            username={selected}
                            onChanged={users.reload}
                        />
                    ) : (
                        <PanelComponent title={t("admin_dashboard.details")}>
                            <p className="py-4 text-center text-muted">
                                {t("admin_dashboard.select_player")}
                            </p>
                        </PanelComponent>
                    )}
                </div>
            </div>
        </>
    );
};

export default UsersManagePage;
