import React from "react";
import { useTranslation } from "react-i18next";

const UserDashboardPage: React.FC = () => {
    const { t } = useTranslation();
    return (
        <>
            <h1 className="text-center">{t("user_dashboard.panel_name")}</h1>
        </>
    );
};

export default UserDashboardPage;
