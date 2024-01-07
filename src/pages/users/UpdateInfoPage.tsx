import React from "react";
import { useTranslation } from "react-i18next";
import UpdateUserForm from "../../forms/UpdateUserForm";
import { useUser } from "../../contexts/UserContext";

const UpdateInfoPage: React.FC = () => {
    const { t } = useTranslation();
    const { user } = useUser();
    return (
        <>
            <h1 className="text-center text-5xl font-bold">
                {t("user_dashboard.panel_name")}
            </h1>
            <div className="flex flex-wrap justify-items-center justify-center">
                <UpdateUserForm />
            </div>
        </>
    );
};

export default UpdateInfoPage;
