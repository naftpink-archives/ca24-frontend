export type Theme = "dark" | "light";

const STORAGE_KEY = "theme";

export const getStoredTheme = (): Theme => {
    try {
        return localStorage.getItem(STORAGE_KEY) === "light" ? "light" : "dark";
    } catch {
        return "dark";
    }
};

export const applyTheme = (theme: Theme) => {
    document.documentElement.classList.toggle("light", theme === "light");
    try {
        localStorage.setItem(STORAGE_KEY, theme);
    } catch {
        // storage can be unavailable (private mode); the theme still applies
    }
};
