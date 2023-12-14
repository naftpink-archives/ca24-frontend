import React from "react";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";

const HomePage: React.FC = () => {
    const { t } = useTranslation();
    return (
        <>
            <Helmet>
                <title>Aneta24 - {t("main_dashboard.home")}</title>
            </Helmet>
            <h1 className="text-amber-400 text-center">
                Placeholder - {t("main_dashboard.home")}
            </h1>
        </>
    );
};

export default HomePage;
