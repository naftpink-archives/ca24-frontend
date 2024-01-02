import React from "react";
import AppRouter from "./routers/AppRouter";
import { useTranslation } from "react-i18next";

const App: React.FC = () => {
    const { i18n } = useTranslation();
    document.documentElement.lang = i18n.language;
    return (
        <>
            <AppRouter />
        </>
    );
};

export default App;
