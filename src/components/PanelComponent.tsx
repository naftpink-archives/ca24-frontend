import React, { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import Spinner from "../utils/Spinner";

// A titled card. Pass `loading` / `error` to show the standard states instead
// of the content.
const PanelComponent: React.FC<{
    title: string;
    action?: ReactNode;
    loading?: boolean;
    error?: string | null;
    onRetry?: () => void;
    children?: ReactNode;
    className?: string;
}> = ({ title, action, loading, error, onRetry, children, className = "" }) => {
    const { t } = useTranslation();
    return (
        <section className={`rounded-3xl bg-surface p-5 sm:p-6 ${className}`}>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl font-bold">{title}</h2>
                {action}
            </div>
            {error ? (
                <div className="text-center" role="alert">
                    <p className="text-red-500">{error}</p>
                    {onRetry && (
                        <button
                            type="button"
                            onClick={onRetry}
                            className="mt-3 rounded-xl bg-raised px-4 py-2 text-sm font-semibold"
                        >
                            {t("dashboard.retry")}
                        </button>
                    )}
                </div>
            ) : loading ? (
                <Spinner />
            ) : (
                children
            )}
        </section>
    );
};

export default PanelComponent;
