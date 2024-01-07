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
            {/*
                <div className="max-w-90 max-h-90 bg-neutral-900 flex flex-wrap lg:justify-between">
                <div className="text-center rounded-3xl bg-blue-500 w-80 h-80 ml-20 mb-2">
                    <p className="font-bold text-3xl">Bonus</p>
                    <a href="/dashboard/top_up">
                        <p className="text-white text-3xl font-bold bottom-0 mt-auto">
                            Top up now!
                        </p>
                    </a>
                </div>
                <div className="text-center rounded-3xl bg-fuchsia-600 w-80 max-h-80 mb-2">
                    <p className="font-bold text-3xl">Partner: </p>
                    <img className="w-70 max-h-70" src="/betclick.png"/>
                </div>
            </div>
                 */}

            <div className="bg-zinc-800 rounded-3xl border-amber-300 mt-3 ml-3 mr-3">
                <h1 className="text-center text-bold text-3xl">
                    {t("games.text")}
                </h1>
                <div className="ml-7 mr-7 flex flex-wrap border-amber-300 rounded-3xl max-w-8xl ">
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
            </div>
        </>
    );
};

export default HomePage;
