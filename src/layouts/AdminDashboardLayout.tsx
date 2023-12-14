import React, { lazy, Suspense } from "react";
import { Outlet } from "react-router-dom";
import { AdminNavbarComponent } from "../components/NavBarComponent";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";

const FooterComponent = lazy(() => import("../components/FooterComponent"));

const AdminLayout: React.FC = () => {
    const [t] = useTranslation();
    return (
        <div className="App">
            <Helmet>
                <title>Aneta24 - {t("admin_dashboard.panel_name")}</title>
            </Helmet>
            <header>
                <AdminNavbarComponent />
            </header>
            <main>
                <Outlet />
            </main>
            <Suspense fallback={<div className="text-center">Loading</div>}>
                <FooterComponent />
            </Suspense>
        </div>
    );
};

export default AdminLayout;
