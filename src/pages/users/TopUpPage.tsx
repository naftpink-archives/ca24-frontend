import React from "react";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";

// Balance top-up is not wired to a payment flow yet; AnetaCoin is virtual.
const TopUpPage: React.FC = () => {
    const { t } = useTranslation();
    return (
        <>
            <Helmet>
                <title>Aneta24 - {t("user_dashboard.top_up")}</title>
            </Helmet>
            <div className="mx-auto max-w-md rounded-3xl bg-surface p-8 text-center">
                <h1 className="text-3xl font-bold">
                    {t("user_dashboard.top_up")}
                </h1>
                <p className="mt-4 text-muted">
                    {t("user_dashboard.top_up_soon")}
                </p>
            </div>
        </>
    );
};

export default TopUpPage;
