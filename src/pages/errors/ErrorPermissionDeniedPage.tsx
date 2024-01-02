import React from "react";
import { useUser } from "../../contexts/UserContext";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const PermissionDenied: React.FC = () => {
    const { user } = useUser();
    const [t] = useTranslation();
    return (
        <>
            <Helmet>
                <title>Aneta24 - {t("errors.access_denied.title")}!</title>
            </Helmet>
            <h1 className="text-center">{t("errors.access_denied.title")}</h1>
            {!user && (
                <p className="text-center">
                    {t("errors.access_denied.texts.text1")}{" "}
                    <Link replace to="/login">
                        {t("errors.access_denied.texts.text2")}
                    </Link>
                </p>
            )}
            {user && !user.admin && (
                <p className="text-center">
                    {t("errors.access_denied.texts.insufficient_permissions")}
                </p>
            )}
        </>
    );
};

export default PermissionDenied;
