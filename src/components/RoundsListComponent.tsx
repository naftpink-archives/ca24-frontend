import React from "react";
import { useTranslation } from "react-i18next";
import { formatCoins, formatDateTime, formatSigned } from "../utils/format";
import { RoundInfo } from "../utils/types";

// Recent rounds, newest first. Reads as a table on wide screens and stacks
// into compact rows on phones.
const RoundsListComponent: React.FC<{ rounds: RoundInfo[] }> = ({ rounds }) => {
    const { t } = useTranslation();

    if (rounds.length === 0) {
        return (
            <p className="py-4 text-center text-muted">
                {t("dashboard.no_rounds")}
            </p>
        );
    }

    return (
        <ul className="divide-y divide-ink/10">
            {rounds.map((round) => {
                const net = round.payout - round.bet;
                return (
                    <li
                        key={round.id}
                        className="grid grid-cols-[1fr_auto] items-center gap-x-4 py-3 sm:grid-cols-[1.2fr_1fr_1fr_auto]"
                    >
                        <div>
                            <p className="font-semibold">
                                {t(`games.${round.game}.name`)}
                            </p>
                            <p className="text-sm text-muted">
                                {formatDateTime(round.created_at)}
                            </p>
                        </div>
                        <p className="hidden text-sm text-muted sm:block">
                            {t("dashboard.bet")}: {formatCoins(round.bet)}
                        </p>
                        <p className="hidden text-sm text-muted sm:block">
                            {t("dashboard.result")}: {round.result}
                        </p>
                        <p
                            className={`text-right font-bold ${
                                round.won ? "text-green-500" : "text-red-500"
                            }`}
                        >
                            {formatSigned(net)}
                            <span className="block text-xs font-medium text-muted sm:hidden">
                                {t("dashboard.bet")} {formatCoins(round.bet)}
                            </span>
                        </p>
                    </li>
                );
            })}
        </ul>
    );
};

export default RoundsListComponent;
