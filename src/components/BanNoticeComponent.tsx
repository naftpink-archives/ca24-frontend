import React from "react";
import { useTranslation } from "react-i18next";
import { useUser } from "../contexts/UserContext";

// Shown on public pages after the server ended the session because the
// account was banned.
const BanNoticeComponent: React.FC = () => {
    const { t } = useTranslation();
    const { ban, dismissBan } = useUser();
    if (!ban) return null;

    return (
        <div
            role="alert"
            className="max-container mt-4 flex flex-wrap items-start justify-between gap-3 rounded-2xl border-2 border-red-500 bg-red-500/10 p-4"
        >
            <div>
                <p className="font-bold">{t("ban_notice.title")}</p>
                <p>
                    {t("ban_notice.reason")}: {ban.reason}
                </p>
                <p className="text-sm text-muted">
                    {ban.expires
                        ? `${t("ban_notice.until")} ${new Date(ban.expires * 1000).toLocaleString()}`
                        : t("ban_notice.permanent")}
                </p>
            </div>
            <button
                type="button"
                onClick={dismissBan}
                className="rounded-xl bg-raised px-4 py-2 text-sm font-semibold"
            >
                {t("ban_notice.dismiss")}
            </button>
        </div>
    );
};

export default BanNoticeComponent;
