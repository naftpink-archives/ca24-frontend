import React, { lazy, Suspense } from "react";
import { Outlet } from "react-router-dom";
import { AdminNavbarComponent } from "../components/NavBarComponent";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";

const FooterComponent = lazy(() => import("../components/FooterComponent"));

const AdminLayout: React.FC = () => {
    const [t] = useTranslation();
    return (
        <div id="App" className="flex min-h-screen flex-col bg-page text-ink">
            <Helmet>
                <title>Aneta24 - {t("admin_dashboard.panel_name")}</title>
            </Helmet>
            <AdminNavbarComponent />
            <main className="max-container flex-1 py-4 sm:py-6">
                <Outlet />
            </main>
            <Suspense
                fallback={<div className="p-4 text-center">Loading...</div>}
            >
                <FooterComponent />
            </Suspense>
        </div>
    );
};

export default AdminLayout;
