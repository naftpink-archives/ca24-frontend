import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import SubmitButtonComponent from "../../components/SubmitButtonComponent";
import FormInputComponent from "../../components/FormInputComponent";
import GameResultComponent from "../../components/GameResultComponent";
import { useGameRound } from "../../hooks/useGameRound";

const RouletteForm: React.FC = () => {
    const [t] = useTranslation();
    const { state, play } = useGameRound("roulette");
    const [betType, setBetType] = useState("number");
    const [betNumber, setBetNumber] = useState("");
    const [betAmount, setBetAmount] = useState("");

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        void play(parseFloat(betAmount), {
            betType,
            betNumber: parseInt(betNumber, 10) || 0,
        });
    };

    return (
        <div className="text-center">
            <p className="mt-2">{t("games.roulette.name")}</p>
            <form
                onSubmit={handleSubmit}
                className="mx-auto mt-4 w-full max-w-sm text-left"
            >
                <select
                    id="betType"
                    name="betType"
                    value={betType}
                    onChange={(event) => setBetType(event.target.value)}
                    className="mb-3 h-14 w-full rounded-2xl border-2 border-amber-300 bg-raised px-4 text-ink"
                >
                    <option value="number">
                        {t("games.roulette.betTypes.number")}
                    </option>
                    <option value="black">
                        {t("games.roulette.betTypes.black")}
                    </option>
                    <option value="red">
                        {t("games.roulette.betTypes.red")}
                    </option>
                </select>
                {betType === "number" && (
                    <FormInputComponent
                        type="number"
                        text={t("games.roulette.betNumber")}
                        name="betNumber"
                        onChange={(event) => setBetNumber(event.target.value)}
                        min={1}
                        max={36}
                        required={true}
                    />
                )}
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

export default RouletteForm;
