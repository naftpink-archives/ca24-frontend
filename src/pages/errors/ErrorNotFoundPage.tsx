import React from "react";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";

const NotFoundPage: React.FC = () => {
    const { t } = useTranslation();
    return (
        <>
            <Helmet>
                <title>Aneta24 - {t("errors.not_found.title")}</title>
            </Helmet>
            <h1 className="text-center">{t("errors.common.error")}</h1>
            <h2 className="text-center">{t("errors.not_found.text")}</h2>
        </>
    );
};

export default NotFoundPage;
