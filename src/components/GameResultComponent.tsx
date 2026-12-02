import React from "react";
import { useTranslation } from "react-i18next";
import Spinner from "../utils/Spinner";
import AlertComponent from "./AlertComponent";
import { RoundState } from "../hooks/useGameRound";

const GameResultComponent: React.FC<{ state: RoundState }> = ({ state }) => {
    const { t } = useTranslation();

    switch (state.status) {
        case "idle":
            return null;
        case "playing":
            return <Spinner />;
        case "won":
            return (
                <p className="mt-4 text-center text-amber-400">
                    {t("games.won")} {state.amount} AnetaCoins!
                </p>
            );
        case "lost":
            return (
                <p className="mt-4 text-center text-red-500">
                    {t("games.lost")}
                </p>
            );
        case "insufficient":
            return (
                <p className="mt-4 text-center text-red-500">
                    {t("games.not_enough_balance")}
                </p>
            );
        case "error":
            return (
                <AlertComponent
                    title={t("errors.common.error")}
                    text={state.message}
                />
            );
    }
};

export default GameResultComponent;
