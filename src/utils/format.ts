import { Totals } from "./types";

const numberFormat = new Intl.NumberFormat(undefined, {
    maximumFractionDigits: 2,
});

/** 1234.5 -> "1,234.5" */
export const formatCoins = (amount: number): string =>
    numberFormat.format(amount);

/** Signed, for results that can be negative: +10 / -5 / 0 */
export const formatSigned = (amount: number): string =>
    `${amount > 0 ? "+" : ""}${formatCoins(amount)}`;

/** UNIX seconds -> local date and time. */
export const formatDateTime = (seconds: number): string =>
    new Date(seconds * 1000).toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
    });

export const formatDate = (seconds: number): string =>
    new Date(seconds * 1000).toLocaleDateString(undefined, {
        dateStyle: "medium",
    });

/** Share of rounds won, as a whole percent. */
export const winRate = (totals: Totals): number =>
    totals.rounds === 0 ? 0 : Math.round((totals.wins / totals.rounds) * 100);

/** What the player is up or down overall. */
export const netResult = (totals: Totals): number =>
    totals.paid_out - totals.wagered;
