import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import RouletteForm from "../../forms/RouletteForm";

const RoulettePage: React.FC = () => {
    const [t] = useTranslation();

    return (
        <>
            <Helmet>
                <title>Aneta24 - {t("games.roulette.name")}</title>
            </Helmet>
            <RouletteForm />
        </>
    );
};

export default RoulettePage;
