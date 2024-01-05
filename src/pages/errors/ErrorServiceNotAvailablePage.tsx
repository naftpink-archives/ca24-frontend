import React from "react";
import { useUser } from "../../contexts/UserContext";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";

const ServiceNotAvailable: React.FC = () => {
    const { user } = useUser();
    const [t] = useTranslation();
    return (
        <>
            <Helmet>
                <title>
                    Aneta24 - {t("errors.service_not_available.title")}!
                </title>
            </Helmet>
            <h1 className="text-center">
                {t("errors.service_not_available.title")}
            </h1>
            <p className="text-center">
                {t("errors.service_not_available.texts.text1")}
            </p>
            <p className="text-center">
                {t("errors.service_not_available.texts.text2")}
            </p>
        </>
    );
};

export default ServiceNotAvailable;
