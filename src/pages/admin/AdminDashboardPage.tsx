import React from "react";
import { useTranslation } from "react-i18next";

const AdminDashboardPage: React.FC = () => {
    const [t] = useTranslation();
    return (
        <>
            <h1 className="text-center">{t("admin_dashboard.panel_name")}</h1>
        </>
    );
};

export default AdminDashboardPage;
