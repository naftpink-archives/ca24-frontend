import React, {
    createContext,
    FC,
    ReactNode,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";
import { gamesSocketUrl, tokenStore } from "../utils/api";
import { banFromBody } from "../utils/ban";
import { useUser } from "./UserContext";

export type GameName = "roulette" | "hash_dice";

export interface RoundResult {
    winner: boolean;
    /** Total paid out on a win, 0 on a loss. */
    amount: number;
    /** The wheel number or the die roll. */
    result: number;
}

/** A round the server refused or could not finish. */
export class RoundFailure extends Error {
    constructor(
        readonly code: "rejected" | "insufficient" | "not_connected" | "lost",
        message: string,
    ) {
        super(message);
        this.name = "RoundFailure";
    }
}

export type SocketStatus = "closed" | "connecting" | "open";

interface GameSocketProps {
    status: SocketStatus;
    /**
     * Places a bet. Resolves with the outcome once the server has revealed
     * it, rejects with RoundFailure. `onStarted` fires when the stake has
     * been taken and the round is under way.
     */
    play: (
        game: GameName,
        bet: Record<string, unknown>,
        onStarted?: () => void,
    ) => Promise<RoundResult>;
}

interface Pending {
    resolve: (result: RoundResult) => void;
    reject: (failure: RoundFailure) => void;
    onStarted?: () => void;
}

const GameSocketContext = createContext<GameSocketProps | undefined>(undefined);

export const useGameSocket = (): GameSocketProps => {
    const context = useContext(GameSocketContext);
    if (!context) {
        throw new Error("useGameSocket can only be used within its provider");
    }
    return context;
};

const MIN_BACKOFF_MS = 1000;
const MAX_BACKOFF_MS = 30_000;
const CLOSE_UNAUTHORIZED = 4001;
const CLOSE_BANNED = 4003;

/**
 * Keeps one websocket to the games service open while a user is signed in.
 * Rounds go over it, and the server pushes balance changes and bans, so the
 * header balance is live and a ban ends the session immediately.
 */
const GameSocketProvider: FC<{ children: ReactNode }> = ({ children }) => {
    const { user, setBalance, endSession, refreshUser, setLive } = useUser();
    const isSignedIn = user !== null;
    const [status, setStatus] = useState<SocketStatus>("closed");
    const socketRef = useRef<WebSocket | null>(null);
    const pendingRef = useRef<Map<string, Pending>>(new Map());
    const nextId = useRef(0);

    // The latest callbacks, so the connection effect only depends on sign-in.
    const handlers = useRef({ setBalance, endSession, refreshUser, setLive });
    useEffect(() => {
        handlers.current = { setBalance, endSession, refreshUser, setLive };
    });

    useEffect(() => {
        if (!isSignedIn) return;

        let stopped = false;
        let retry: ReturnType<typeof setTimeout> | undefined;
        let backoff = MIN_BACKOFF_MS;

        const failPending = (failure: RoundFailure) => {
            for (const pending of pendingRef.current.values()) {
                pending.reject(failure);
            }
            pendingRef.current.clear();
        };

        const connect = () => {
            const token = tokenStore.get();
            if (!token) return;
            setStatus("connecting");
            const ws = new WebSocket(gamesSocketUrl());
            socketRef.current = ws;

            ws.onopen = () => ws.send(JSON.stringify({ type: "auth", token }));

            ws.onmessage = (event) => {
                let message: Record<string, unknown>;
                try {
                    message = JSON.parse(String(event.data));
                } catch {
                    return;
                }
                const pending =
                    typeof message.id === "string"
                        ? pendingRef.current.get(message.id)
                        : undefined;

                switch (message.type) {
                    case "ready":
                        backoff = MIN_BACKOFF_MS;
                        setStatus("open");
                        handlers.current.setLive(true);
                        handlers.current.setBalance(Number(message.balance));
                        break;
                    case "balance":
                        handlers.current.setBalance(Number(message.balance));
                        break;
                    case "banned": {
                        const ban = banFromBody(message.ban);
                        if (ban) handlers.current.endSession(ban);
                        break;
                    }
                    case "round_started":
                        pending?.onStarted?.();
                        break;
                    case "round_result":
                        if (!pending) break;
                        pendingRef.current.delete(message.id as string);
                        handlers.current.setBalance(Number(message.balance));
                        pending.resolve({
                            winner: message.winner === true,
                            amount: Number(message.amount),
                            result: Number(message.result),
                        });
                        break;
                    case "round_error":
                        if (!pending) break;
                        pendingRef.current.delete(message.id as string);
                        pending.reject(
                            new RoundFailure(
                                message.message === "Not enough balance!"
                                    ? "insufficient"
                                    : "rejected",
                                String(message.message ?? "Round failed"),
                            ),
                        );
                        break;
                }
            };

            ws.onclose = (event) => {
                if (socketRef.current === ws) socketRef.current = null;
                setStatus("closed");
                handlers.current.setLive(false);
                // A round that was in flight may or may not have finished.
                if (pendingRef.current.size > 0) {
                    failPending(new RoundFailure("lost", "Connection lost"));
                    void handlers.current.refreshUser();
                }
                if (stopped) return;
                if (
                    event.code === CLOSE_BANNED ||
                    event.code === CLOSE_UNAUTHORIZED
                ) {
                    // Validate the token over REST; that logs out or bans.
                    void handlers.current.refreshUser();
                    return;
                }
                retry = setTimeout(connect, backoff);
                backoff = Math.min(backoff * 2, MAX_BACKOFF_MS);
            };
        };

        connect();

        return () => {
            stopped = true;
            clearTimeout(retry);
            socketRef.current?.close();
            socketRef.current = null;
            failPending(new RoundFailure("lost", "Connection lost"));
            handlers.current.setLive(false);
            setStatus("closed");
        };
    }, [isSignedIn]);

    const play = useCallback<GameSocketProps["play"]>(
        (game, bet, onStarted) => {
            const ws = socketRef.current;
            if (!ws || ws.readyState !== WebSocket.OPEN || status !== "open") {
                return Promise.reject(
                    new RoundFailure("not_connected", "Not connected"),
                );
            }
            const id = String(++nextId.current);
            return new Promise<RoundResult>((resolve, reject) => {
                pendingRef.current.set(id, { resolve, reject, onStarted });
                ws.send(JSON.stringify({ type: "play", id, game, ...bet }));
            });
        },
        [status],
    );

    const value = useMemo(() => ({ status, play }), [status, play]);

    return (
        <GameSocketContext.Provider value={value}>
            {children}
        </GameSocketContext.Provider>
    );
};

export { GameSocketProvider };
