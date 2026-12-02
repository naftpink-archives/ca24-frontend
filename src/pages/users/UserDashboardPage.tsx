import React from "react";
import { useTranslation } from "react-i18next";
import { useRequiredUser } from "../../hooks/useRequiredUser";

const UserDashboardPage: React.FC = () => {
    const { t } = useTranslation();
    const user = useRequiredUser();

    const formatDate = (date: Date): string => {
        return `${date.toLocaleDateString()} ${date.toLocaleTimeString()}`;
    };

    return (
        <>
            <h1 className="text-center text-3xl font-bold sm:text-5xl">
                {t("user_dashboard.panel_name")}
            </h1>
            <div className="flex flex-wrap justify-items-center justify-center">
                <div className="mt-6 w-full max-w-md space-y-2 break-words rounded-3xl border-4 border-orange-400 bg-surface p-6 text-center">
                    <h1 className="text-3xl font-bold">Profile</h1>
                    <p className="text-lg font-bold sm:text-2xl">
                        {t("user_dashboard.username")}
                        <span className="text-lg font-normal sm:text-2xl">
                            {user.username}
                        </span>
                    </p>
                    <p className="text-lg font-bold sm:text-2xl">
                        {t("user_dashboard.balance")}
                        <span className="text-lg font-normal sm:text-2xl">
                            {user.balance} AnetaCoin
                        </span>
                    </p>
                    <p className="text-lg font-bold sm:text-2xl">
                        {t("user_dashboard.email")}
                        <span className="text-lg font-normal sm:text-2xl">
                            {user.email}
                        </span>
                    </p>
                    <p className="text-lg font-bold sm:text-2xl">
                        {t("user_dashboard.created_at")}
                        <span className="text-lg font-normal sm:text-2xl">
                            {formatDate(new Date(user.created_at * 1000))}
                        </span>
                    </p>
                    <p className="text-lg font-bold sm:text-2xl">
                        {t("user_dashboard.updated_at")}
                        <span className="text-lg font-normal sm:text-2xl">
                            {formatDate(new Date(user.updated_at * 1000))}
                        </span>
                    </p>
                </div>
            </div>
        </>
    );
};

export default UserDashboardPage;
