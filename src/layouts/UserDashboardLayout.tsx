import React, { lazy, Suspense } from "react";
import { Outlet } from "react-router-dom";
import { UserNavbarComponent } from "../components/NavBarComponent";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";

const FooterComponent = lazy(() => import("../components/FooterComponent"));

const UserLayout: React.FC = () => {
    const { t } = useTranslation();
    return (
        <div className="App">
            <Helmet>
                <title>Aneta24 - {t("user_dashboard.panel_name")}</title>
            </Helmet>
            <header>
                <UserNavbarComponent />
            </header>
            <main>
                <Outlet />
            </main>
            <Suspense fallback={<div>Loading...</div>}>
                <FooterComponent />
            </Suspense>
        </div>
    );
};

export default UserLayout;
