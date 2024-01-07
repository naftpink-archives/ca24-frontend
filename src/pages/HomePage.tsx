import React from "react";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";
import GameTileComponent from "../components/GameTileComponent";

const HomePage: React.FC = () => {
    const { t } = useTranslation();
    return (
        <>
            <Helmet>
                <title>Aneta24 - {t("main_dashboard.home")}</title>
            </Helmet>

            <h1 className="text-center text-bold text-3xl">Games:</h1>
            <div className="ml-7 mr-7 flex flex-wrap border-amber-300 rounded-3xl max-w-8xl bg-zinc-800">
                <GameTileComponent
                    text={t("games.roulette.name")}
                    color="bg-yellow-400"
                    logo="/roulette.png"
                    href="/games/roulette"
                />
                <GameTileComponent
                    text={t("games.blackjack.name")}
                    color="bg-fuchsia-600"
                    logo="/blackjack.png"
                    href=""
                />
                <GameTileComponent
                    text={t("games.bingo.name")}
                    color="bg-blue-500"
                    logo="/bingo.png"
                    href=""
                />
                <GameTileComponent
                    text={t("games.hash_dice.name")}
                    color="bg-lime-600"
                    logo="/hash_dice.png"
                    href="/games/hash_dice"
                />
            </div>
        </>
    );
};

export default HomePage;
