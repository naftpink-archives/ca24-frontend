import React from "react";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import LoginForm from "../forms/LoginForm";

const LoginPage: React.FC = () => {
    const [t] = useTranslation();

    return (
        <>
            <Helmet>
                <title>Aneta24 - {t("main_dashboard.login")}</title>
            </Helmet>
            <LoginForm />
        </>
    );
};

export default LoginPage;
