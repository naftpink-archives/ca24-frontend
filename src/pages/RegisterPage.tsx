import React, { JSX, lazy, Suspense, useState } from "react";
import { Helmet } from "react-helmet";
import { useTranslation } from "react-i18next";
import RegisterForm from "../forms/RegisterForm";

const RegisterPage: React.FC = () => {
    const [t] = useTranslation();
    return (
        <>
            <Helmet>
                <title>Aneta24 - {t("main_dashboard.register")}</title>
            </Helmet>
            <RegisterForm />
        </>
    );
};

export default RegisterPage;
