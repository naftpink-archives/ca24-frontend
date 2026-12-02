import React from "react";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import GameTileComponent from "../components/GameTileComponent";

const HomePage: React.FC = () => {
    const { t } = useTranslation();
    const soon = t("main_dashboard.coming_soon");

    return (
        <>
            <Helmet>
                <title>Aneta24 - {t("main_dashboard.home")}</title>
            </Helmet>

            <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)]">
                <section className="flex flex-col justify-between gap-6 rounded-3xl bg-gradient-to-br from-blue-500 to-blue-700 p-6 text-white sm:p-8">
                    <p className="text-3xl leading-tight sm:text-4xl">
                        <span className="font-light">{t("home.bonus")}</span>
                        <br />
                        <strong className="text-4xl font-extrabold sm:text-5xl">
                            100%
                        </strong>
                        <br />
                        <span className="font-light">
                            {t("home.of_deposit")}
                        </span>
                    </p>
                    <Link
                        to="/dashboard/topup"
                        className="rounded-2xl bg-yellow-400 px-6 py-4 text-center text-2xl font-bold text-neutral-900 transition-colors hover:bg-yellow-300 sm:text-3xl"
                    >
                        {t("home.top_up_now")}
                    </Link>
                </section>

                <section className="relative flex min-h-64 flex-col justify-between gap-6 overflow-hidden rounded-3xl bg-surface p-6 sm:p-8">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,transparent_35%,#22c80d_100%)]"
                    />
                    <div className="relative">
                        <h1 className="text-3xl font-extrabold sm:text-4xl">
                            {t("home.popular_title")}
                        </h1>
                        <p className="mt-2 text-lg sm:text-xl">
                            {t("home.popular_subtitle")}
                        </p>
                    </div>
                    <Link
                        to="/games/roulette"
                        className="relative w-full self-start rounded-2xl bg-green-500 px-6 py-4 text-center text-2xl font-bold text-neutral-900 transition-colors hover:bg-green-400 sm:w-auto sm:text-3xl"
                    >
                        {t("home.play_now")}
                    </Link>
                </section>
            </div>

            <section
                id="games"
                className="mt-4 rounded-[2rem] bg-surface p-5 sm:p-8"
            >
                <h2 className="text-3xl font-extrabold sm:text-4xl">
                    {t("home.suggested_games")}
                </h2>
                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                    <GameTileComponent
                        text={t("games.poker.name")}
                        color="bg-red-600"
                        logo="/poker.svg"
                        soonLabel={soon}
                    />
                    <GameTileComponent
                        text={t("games.roulette.name")}
                        color="bg-yellow-500"
                        logo="/roulette.png"
                        href="/games/roulette"
                    />
                    <GameTileComponent
                        text={t("games.blackjack.name")}
                        color="bg-fuchsia-600"
                        logo="/blackjack.png"
                        soonLabel={soon}
                    />
                    <GameTileComponent
                        text={t("games.hash_dice.name")}
                        color="bg-lime-500"
                        logo="/hash_dice.svg"
                        href="/games/hash_dice"
                    />
                    <GameTileComponent
                        text={t("games.bingo.name")}
                        color="bg-orange-500"
                        logo="/bingo.png"
                        soonLabel={soon}
                    />
                </div>
            </section>
        </>
    );
};

export default HomePage;
