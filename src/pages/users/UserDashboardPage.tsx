import React from "react";
import { useTranslation } from "react-i18next";
import UpdateUserForm from "../../forms/UpdateUserForm";

const UserDashboardPage: React.FC = () => {
    const { t } = useTranslation();
    return (
        <>
            <h1 className="text-center text-5xl font-bold">
                {t("user_dashboard.panel_name")}
            </h1>
            <UpdateUserForm />
        </>
    );
};

export default UserDashboardPage;
