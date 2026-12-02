import React from "react";
import { useTranslation } from "react-i18next";
import UpdateUserForm from "../../forms/UpdateUserForm";

const UpdateInfoPage: React.FC = () => {
    const { t } = useTranslation();
    return (
        <>
            <h1 className="text-center text-3xl font-bold sm:text-5xl">
                {t("user_dashboard.panel_name")}
            </h1>
            <div className="flex flex-wrap justify-items-center justify-center">
                <UpdateUserForm />
            </div>
        </>
    );
};

export default UpdateInfoPage;
