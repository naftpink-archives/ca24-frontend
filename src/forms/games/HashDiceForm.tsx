import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import SubmitButtonComponent from "../../components/SubmitButtonComponent";
import FormInputComponent from "../../components/FormInputComponent";
import GameResultComponent from "../../components/GameResultComponent";
import { useGameRound } from "../../hooks/useGameRound";

const HashDiceForm: React.FC = () => {
    const [t] = useTranslation();
    const { state, play } = useGameRound("hash_dice");
    const [clientSeed, setClientSeed] = useState("");
    const [betAmount, setBetAmount] = useState("");

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        void play(parseFloat(betAmount), { clientSeed });
    };

    return (
        <div className="text-center">
            <p className="mt-2">{t("games.hash_dice.name")}</p>
            <form
                onSubmit={handleSubmit}
                className="mx-auto mt-4 w-full max-w-sm text-left"
            >
                <FormInputComponent
                    type="text"
                    text={t("games.hash_dice.client_seed")}
                    name="clientSeed"
                    onChange={(event) => setClientSeed(event.target.value)}
                    maxLength={36}
                    required={false}
                />
                <FormInputComponent
                    type="number"
                    text={t("games.roulette.betAmount")}
                    name="betAmount"
                    onChange={(event) => setBetAmount(event.target.value)}
                    min={5}
                    max={25}
                    step={0.01}
                    required={true}
                />
                <SubmitButtonComponent
                    text={t("games.play_button")}
                    disabled={state.status === "playing"}
                />
            </form>
            <GameResultComponent state={state} />
        </div>
    );
};

export default HashDiceForm;
