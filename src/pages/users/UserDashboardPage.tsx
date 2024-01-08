import React from "react";
import { useTranslation } from "react-i18next";
import { useUser } from "../../contexts/UserContext";

const UserDashboardPage: React.FC = () => {
    const { t } = useTranslation();
    const { user } = useUser();

    const formatDate = (date: Date): string => {
        return `${date.toLocaleDateString()} ${date.toLocaleTimeString()}`;
    };

    return (
        <>
            <h1 className="text-center text-5xl font-bold">
                {t("user_dashboard.panel_name")}
            </h1>
            <div className="flex flex-wrap justify-items-center justify-center">
                <div className="w-96 h-70 bg-zinc-900 rounded-3xl border-4 border-orange-400 text-center mb-2 ml-2 mr-2">
                    <h1 className="text-3xl font-bold">Profile</h1>
                    <p className="text-2xl font-bold">
                        {t("user_dashboard.username")}
                        <span className="text-2xl font-normal">
                            {user!!.username}
                        </span>
                    </p>
                    <p className="text-2xl font-bold">
                        {t("user_dashboard.balance")}
                        <span className="text-2xl font-normal">
                            {user!!.balance} AnetaCoin
                        </span>
                    </p>
                    <p className="text-2xl font-bold">
                        {t("user_dashboard.email")}
                        <span className="text-2xl font-normal">
                            {user!!.email}
                        </span>
                    </p>
                    <p className="text-2xl font-bold">
                        {t("user_dashboard.created_at")}
                        <span className="text-2xl font-normal">
                            {formatDate(new Date(user!!.created_at * 1000))}
                        </span>
                    </p>
                    <p className="text-2xl font-bold">
                        {t("user_dashboard.updated_at")}
                        <span className="text-2xl font-normal">
                            {formatDate(new Date(user!!.updated_at * 1000))}
                        </span>
                    </p>
                </div>
            </div>
        </>
    );
};

export default UserDashboardPage;
