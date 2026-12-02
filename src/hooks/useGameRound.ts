import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import {
    GameName,
    RoundFailure,
    useGameSocket,
} from "../contexts/GameSocketContext";
import { useUser } from "../contexts/UserContext";

export type RoundState =
    | { status: "idle" }
    | { status: "playing" }
    | { status: "won"; amount: number }
    | { status: "lost" }
    | { status: "insufficient" }
    | { status: "error"; message: string };

/**
 * Plays one round of a game over the games websocket and tracks its state.
 * The server paces the round: "playing" lasts until it reveals the result.
 */
export const useGameRound = (game: GameName) => {
    const { t } = useTranslation();
    const { user } = useUser();
    const socket = useGameSocket();
    const [state, setState] = useState<RoundState>({ status: "idle" });

    const play = useCallback(
        async (betAmount: number, bet: Record<string, unknown>) => {
            if (!user || betAmount > user.balance) {
                setState({ status: "insufficient" });
                return;
            }
            setState({ status: "playing" });
            try {
                const result = await socket.play(game, { ...bet, betAmount });
                setState(
                    result.winner
                        ? { status: "won", amount: result.amount }
                        : { status: "lost" },
                );
            } catch (error) {
                if (
                    error instanceof RoundFailure &&
                    error.code === "insufficient"
                ) {
                    setState({ status: "insufficient" });
                } else if (error instanceof RoundFailure) {
                    setState({
                        status: "error",
                        message:
                            error.code === "not_connected"
                                ? t("games.not_connected")
                                : error.code === "lost"
                                  ? t("games.connection_lost")
                                  : error.message,
                    });
                } else {
                    setState({
                        status: "error",
                        message:
                            error instanceof Error
                                ? error.message
                                : String(error),
                    });
                }
            }
        },
        [game, socket, t, user],
    );

    return { state, play };
};
