import React from "react";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import HashDiceForm from "../../forms/games/HashDiceForm";

const HashDicePage: React.FC = () => {
    const [t] = useTranslation();

    return (
        <>
            <Helmet>
                <title>Aneta24 - {t("games.hash_dice.name")}</title>
            </Helmet>
            <HashDiceForm />
        </>
    );
};

export default HashDicePage;
