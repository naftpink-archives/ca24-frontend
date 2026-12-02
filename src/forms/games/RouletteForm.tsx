import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import SubmitButtonComponent from "../../components/SubmitButtonComponent";
import FormInputComponent from "../../components/FormInputComponent";
import AlertComponent from "../../components/AlertComponent";
import Spinner from "../../utils/Spinner";
import { delay, randomInt } from "../../utils/HelperUtils";
import { useUser } from "../../contexts/UserContext";

const RouletteForm: React.FC = () => {
    const [t] = useTranslation();
    const { user } = useUser();
    const [formData, setFormData] = useState({
        betType: "number",
        betNumber: 0,
        betAmount: 0,
    });
    const [error, setError] = useState(false);
    const [text, setText] = useState("");
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<boolean | null>(null);
    const [playing, setPlaying] = useState<boolean | null>(null); //hacky fix
    const [amount, setAmount] = useState<boolean | null>(null);

    const handleInputChange = (
        event:
            | React.ChangeEvent<HTMLInputElement>
            | React.ChangeEvent<HTMLSelectElement>,
    ) => {
        let { name, value } = event.target;
        setFormData((prevFormData) => ({
            ...prevFormData,
            [name]: value,
        }));
    };

    const play = async () => {
        const timeout: number = randomInt(2, 7) * 1000;
        if (process.env.NODE_ENV === "development")
            console.log(`Current timeout: ${timeout}`);
        setResult(null);
        setLoading(true);
        setPlaying(true);
        const serialized_data = {
            betType: formData.betType,
            betNumber: parseInt(String(formData.betNumber)),
            betAmount: parseFloat(String(formData.betAmount)),
        };
        if (user!!.balance - serialized_data["betAmount"] <= 0) {
            setResult(null);
            setLoading(false);
            return;
        }
        try {
            const token: string = localStorage.getItem("token")!!;
            await delay(timeout);
            const response = await fetch(
                `${process.env.PUBLIC_GAMES_URL}/games/roulette`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: token,
                    },
                    body: JSON.stringify(serialized_data),
                },
            );
            if (!response.ok) {
                console.error("");
                return;
            }
            const respData = await response.json();
            if (respData["winner"] == true) {
                setResult(true);
                setLoading(false);
                setAmount(respData["amount"]);
            } else if (respData["winner"] == false) {
                setResult(false);
                setLoading(false);
            } else {
                setLoading(false);
                console.error(respData["message"]);
            }
        } catch (error) {
            setLoading(false);
            console.error(error);
        }
    };

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        play();
    };

    return (
        <>
            {error && (
                <AlertComponent text={text} title={t("errors.common.error")} />
            )}
            <div className="text-center justify-center">
                <p className="mt-2">{t("games.roulette.name")}</p>
                <form
                    onSubmit={handleSubmit}
                    className="mx-auto mt-4 w-full max-w-sm text-left"
                >
                    <select
                        id="betType"
                        name="betType"
                        onChange={handleInputChange}
                        className="mb-3 h-14 w-full rounded-2xl border-2 border-amber-300 bg-raised px-4 text-ink"
                    >
                        <option value="number" defaultChecked>
                            {t("games.roulette.betTypes.number")}
                        </option>
                        <option value="black">
                            {t("games.roulette.betTypes.black")}
                        </option>
                        <option value="red">
                            {t("games.roulette.betTypes.red")}
                        </option>
                    </select>
                    <FormInputComponent
                        type="number"
                        text={t("games.roulette.betNumber")}
                        name="betNumber"
                        onChange={handleInputChange}
                        min={1}
                        max={36}
                        required={true}
                    />
                    <FormInputComponent
                        type="number"
                        text={t("games.roulette.betAmount")}
                        name="betAmount"
                        onChange={handleInputChange}
                        min={5}
                        max={25}
                        required={true}
                    />
                    <br />
                    <SubmitButtonComponent text={t("games.play_button")} />
                </form>
                {loading && <Spinner />}
                {!loading && result == true && (
                    <p className="text-center text-amber-400">
                        {t("games.won")} {amount} AnetaCoins!
                    </p>
                )}
                {!loading && result == false && (
                    <p className="text-center text-red-600">
                        {t("games.lost")}
                    </p>
                )}
                {!loading && result == null && playing != null && (
                    <p className="text-center text-red-600">
                        {t("games.not_enough_balance")}
                    </p>
                )}
            </div>
        </>
    );
};

export default RouletteForm;
