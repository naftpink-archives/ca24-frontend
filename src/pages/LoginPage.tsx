import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import LoginForm from "../forms/LoginForm";
import { Navigate } from "react-router-dom";

const LoginPage: React.FC = () => {
    const [t] = useTranslation();
    const [available, setAvailable] = useState(true);
    const test_connection = async () => {
        try {
            const response = await fetch(
                `${process.env.PUBLIC_API_URL}/hello/`,
                {
                    method: "GET",
                },
            );
            if (!response.ok) {
                console.error("Service not available!");
                setAvailable(false);
                return;
            }
        } catch (e) {
            console.error("Service not available!");
            setAvailable(false);
            return;
        }
    };

    useEffect(() => {
        test_connection();
    }, []);

    return (
        <>
            <Helmet>
                <title>Aneta24 - {t("main_dashboard.login")}</title>
            </Helmet>
            {available ? (
                <LoginForm />
            ) : (
                <Navigate replace to="/errors/service_not_available" />
            )}
        </>
    );
};

export default LoginPage;
