import React from "react";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import UpdateUserForm from "../../forms/UpdateUserForm";

const UpdateInfoPage: React.FC = () => {
    const { t } = useTranslation();
    return (
        <>
            <Helmet>
                <title>Aneta24 - {t("dashboard.edit_profile")}</title>
            </Helmet>
            <UpdateUserForm />
            <div className="mx-auto mt-6 w-full max-w-md rounded-3xl bg-surface p-5 text-center">
                <p className="text-sm text-muted">
                    {t("user_dashboard.sign_out_everywhere_hint")}
                </p>
                <Link
                    to="/logout?all=1"
                    className="mt-3 inline-block rounded-xl bg-raised px-4 py-3 font-semibold text-ink hover:text-accent"
                >
                    {t("user_dashboard.sign_out_everywhere")}
                </Link>
            </div>
        </>
    );
};

export default UpdateInfoPage;
