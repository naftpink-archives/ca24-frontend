import { useCallback, useState } from "react";
import { useUser } from "../contexts/UserContext";
import { request } from "../utils/api";
import { delay, randomInt } from "../utils/HelperUtils";

export type RoundState =
    | { status: "idle" }
    | { status: "playing" }
    | { status: "won"; amount: number }
    | { status: "lost" }
    | { status: "insufficient" }
    | { status: "error"; message: string };

interface GameResponse {
    winner: boolean;
    /** Total paid out on a win, 0 on a loss. */
    amount: number;
    message?: string;
}

/**
 * Plays one round of a game against the games service and tracks its state.
 * A short random pause keeps the "spinning" feel even when the server answers
 * instantly.
 */
export const useGameRound = (game: "roulette" | "hash_dice") => {
    const { user, refreshUser } = useUser();
    const [state, setState] = useState<RoundState>({ status: "idle" });

    const play = useCallback(
        async (betAmount: number, bet: Record<string, unknown>) => {
            if (!user || betAmount > user.balance) {
                setState({ status: "insufficient" });
                return;
            }
            setState({ status: "playing" });
            try {
                const [result] = await Promise.all([
                    request<GameResponse>("games", `/games/${game}`, {
                        body: { ...bet, betAmount },
                    }),
                    delay(randomInt(1, 3) * 1000),
                ]);
                setState(
                    result.winner
                        ? { status: "won", amount: result.amount }
                        : { status: "lost" },
                );
                void refreshUser();
            } catch (error) {
                setState({
                    status: "error",
                    message:
                        error instanceof Error ? error.message : String(error),
                });
            }
        },
        [game, refreshUser, user],
    );

    return { state, play };
};
