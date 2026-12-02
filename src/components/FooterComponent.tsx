import React from "react";
import { useTranslation } from "react-i18next";

const FooterComponent: React.FC = () => {
    const [t] = useTranslation();
    return (
        <footer className="mt-10 border-t border-ink/10 text-sm text-muted">
            <div className="max-container grid items-start gap-8 py-8 md:grid-cols-[1fr_auto_1fr] md:gap-12">
                <div className="space-y-1">
                    <p className="text-base font-bold text-ink">
                        {t("footer.created_by")}
                        <a
                            className="hover:underline"
                            href="https://github.com/naftpink"
                            target="_blank"
                            rel="noreferrer"
                        >
                            naftpink
                        </a>
                    </p>
                    <p>{t("footer.copyright")}</p>
                    <p>{t("footer.demo_notice")}</p>
                    <p>{t("footer.tagline")}</p>
                </div>

                <img
                    src="/logo.png"
                    alt="Aneta24"
                    className="hidden h-14 w-14 rounded-xl md:block"
                />

                <div className="grid grid-cols-2 gap-8 md:justify-self-end">
                    <div>
                        <strong className="text-base text-ink">
                            {t("footer.games.text")}
                        </strong>
                        <ul className="mt-2 space-y-1">
                            <li>{t("games.poker.name")}</li>
                            <li>
                                <a
                                    className="hover:text-ink"
                                    href="/games/roulette"
                                >
                                    {t("games.roulette.name")}
                                </a>
                            </li>
                            <li>{t("games.bingo.name")}</li>
                        </ul>
                    </div>
                    <div>
                        <strong className="text-base text-ink">
                            {t("footer.contact.text")}
                        </strong>
                        <ul className="mt-2 space-y-1">
                            <li>
                                <a
                                    className="hover:text-ink"
                                    href="https://github.com/naftpink-archives"
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    {t("footer.contact.source")}
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default FooterComponent;
