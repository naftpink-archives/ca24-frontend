import { UserInt } from "../contexts/UserContext";

export type GameName = "roulette" | "hash_dice";

export interface RoundInfo {
    id: number;
    game: GameName;
    bet: number;
    /** Total paid out, stake included. 0 on a loss. */
    payout: number;
    /** The wheel number or the die roll. */
    result: number;
    won: boolean;
    /** UNIX seconds. */
    created_at: number;
}

export interface Totals {
    rounds: number;
    wins: number;
    wagered: number;
    paid_out: number;
}

export interface Overview {
    users: number;
    new_users_24h: number;
    active_bans: number;
    total: Totals & { house_profit: number };
    last_24h: Totals & { house_profit: number };
}

export interface UserPage {
    count: number;
    page: number;
    pages: number;
    results: UserInt[];
}
