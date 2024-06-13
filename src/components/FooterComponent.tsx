import React from "react";
import { useTranslation } from "react-i18next";

const FooterComponent: React.FC = () => {
    const [t] = useTranslation();
    return (
        <footer className="hidden lg:block bg-neutral-900 p-4 fixed bottom-0 w-full">
            <div className="flex justify-between">
                <div className="text-white">
                    <div>
                        <p className="inline">{t("footer.created_by")}</p>
                        <p className="inline font-bold">naft</p>
                        <br />
                        <p className="inline">{t("footer.copyright")}</p>
                    </div>
                </div>

                <div className="text-white">
                    <img src="/logo.png" alt="Logo" className="h-16 w-16" />
                </div>

                <div className="text-white flex justify-between space-x-4">
                    {/*    <div>
                        <strong>{t("footer.games.text")}:</strong>
                        <ul>
                            <li>{t("footer.games.poker")}</li>
                            <li>{t("footer.games.roulette")}</li>
                        </ul>
                        </div>*/}

                    <div>
                        <strong>{t("footer.contact.text")}:</strong>
                        <ul>
                            <li>{t("footer.contact.email")}: test@test.pl</li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default FooterComponent;
