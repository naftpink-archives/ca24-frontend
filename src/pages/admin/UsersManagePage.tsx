import React from "react";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
//import SearchUserForm from "../../forms/SearchUserForm";

const UsersManagePage: React.FC = () => {
    const [t] = useTranslation();
    return (
        <>
            <Helmet>
                <title>
                    {document.title} - {t("admin_dashboard.user_manager")}
                </title>
            </Helmet>
            <h1 className="text-center">
                {t("admin_dashboard.panel_name")} -{" "}
                {t("admin_dashboard.user_manager")}
            </h1>
            <h1 className="text-center">Disabled due to bug</h1>
            {
                //<SearchUserForm />
            }
        </>
    );
};

export default UsersManagePage;
