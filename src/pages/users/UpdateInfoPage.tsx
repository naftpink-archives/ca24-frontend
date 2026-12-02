import React from "react";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import UpdateUserForm from "../../forms/UpdateUserForm";

const UpdateInfoPage: React.FC = () => {
    const { t } = useTranslation();
    return (
        <>
            <Helmet>
                <title>Aneta24 - {t("dashboard.edit_profile")}</title>
            </Helmet>
            <UpdateUserForm />
        </>
    );
};

export default UpdateInfoPage;
