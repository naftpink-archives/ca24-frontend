import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { FiMoon, FiSun } from "react-icons/fi";
import { applyTheme, getStoredTheme, Theme } from "../utils/theme";

const ThemeToggleComponent: React.FC = () => {
    const { t } = useTranslation();
    const [theme, setTheme] = useState<Theme>(getStoredTheme);

    const toggle = () => {
        const next: Theme = theme === "dark" ? "light" : "dark";
        applyTheme(next);
        setTheme(next);
    };

    return (
        <button
            type="button"
            onClick={toggle}
            aria-label={t("main_dashboard.toggle_theme")}
            title={t("main_dashboard.toggle_theme")}
            className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-raised text-2xl text-amber-400 transition-colors hover:brightness-110 sm:h-14 sm:w-14"
        >
            {theme === "dark" ? <FiSun /> : <FiMoon />}
        </button>
    );
};

export default ThemeToggleComponent;
