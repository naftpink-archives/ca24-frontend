import React from "react";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet";

const HomePage: React.FC = () => {
    const { t } = useTranslation();
    return <h1 className="text-amber-400 text-center">Hello world!</h1>;
};

export default HomePage;
