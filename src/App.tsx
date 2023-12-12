import React from "react";
import { RouterProvider } from "react-router-dom";
import AppRouter from "./routers/AppRouter";
import { useTranslation } from "react-i18next";

const App: React.FC = () => {
    const { i18n } = useTranslation();
    document.documentElement.lang = i18n.language;
    return (
        <>
            <RouterProvider router={AppRouter} />
        </>
    );
};

export default App;
