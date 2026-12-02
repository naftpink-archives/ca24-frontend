import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";
import { RxHamburgerMenu } from "react-icons/rx";
import { AiOutlineClose } from "react-icons/ai";
import { useUser } from "../contexts/UserContext";
import NavItemComponent from "./NavItemComponent";
import ThemeToggleComponent from "./ThemeToggleComponent";

type NavItem = { href?: string; text: string; pushRight?: boolean };
type AuthLink = { href: string; text: string };

const authButtonClasses =
    "grid h-12 place-items-center rounded-xl bg-raised px-6 text-sm font-semibold text-ink transition-colors hover:brightness-110 sm:h-14";

// Shared site header: logo, top-up call to action, theme toggle and account
// links on the first row, then a pill navigation bar. Below the `md`
// breakpoint the account links collapse into a menu and the pill bar scrolls
// horizontally instead of wrapping.
const HeaderComponent: React.FC<{
    items: NavItem[];
    auth: AuthLink[];
    /** The top-up call to action; admin pages have no use for it. */
    showTopUp?: boolean;
}> = ({ items, auth, showTopUp = true }) => {
    const { t } = useTranslation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { pathname } = useLocation();

    useEffect(() => {
        setIsMenuOpen(false);
    }, [pathname]);

    return (
        <header className="max-container space-y-3 pt-3 sm:space-y-4 sm:pt-5">
            <div className="flex items-center gap-3 sm:gap-4">
                <Link to="/" className="shrink-0">
                    <img
                        src="/logo.png"
                        alt="Aneta24"
                        className="h-12 w-12 rounded-xl sm:h-16 sm:w-16"
                    />
                </Link>
                {showTopUp && (
                    <Link
                        to="/dashboard/topup"
                        className="grid h-12 place-items-center rounded-xl bg-yellow-400 px-4 text-sm font-bold text-neutral-900 transition-colors hover:bg-yellow-300 sm:h-14 sm:px-6"
                    >
                        {t("main_dashboard.top_up_balance")}
                    </Link>
                )}
                <div className="ml-auto flex items-center gap-3">
                    <ThemeToggleComponent />
                    <div className="hidden gap-3 md:flex">
                        {auth.map((link) => (
                            <Link
                                key={link.href}
                                to={link.href}
                                className={authButtonClasses}
                            >
                                {link.text}
                            </Link>
                        ))}
                    </div>
                    <button
                        type="button"
                        className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-raised text-2xl text-ink md:hidden"
                        aria-label={t("main_dashboard.menu")}
                        aria-expanded={isMenuOpen}
                        aria-controls="account-menu"
                        onClick={() => setIsMenuOpen((open) => !open)}
                    >
                        {isMenuOpen ? <AiOutlineClose /> : <RxHamburgerMenu />}
                    </button>
                </div>
            </div>

            {isMenuOpen && (
                <div
                    id="account-menu"
                    className="flex flex-col gap-2 rounded-2xl bg-surface p-3 md:hidden"
                >
                    {auth.map((link) => (
                        <Link
                            key={link.href}
                            to={link.href}
                            className={`${authButtonClasses} h-12`}
                        >
                            {link.text}
                        </Link>
                    ))}
                </div>
            )}

            <nav aria-label="Main" className="rounded-2xl bg-surface px-2">
                <ul className="flex items-center gap-1 overflow-x-auto py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {items.map((item) => (
                        <NavItemComponent
                            key={item.href ?? item.text}
                            href={item.href}
                            text={item.text}
                            pushRight={item.pushRight}
                            soonLabel={t("main_dashboard.coming_soon")}
                        />
                    ))}
                </ul>
            </nav>
        </header>
    );
};

export const DefaultNavbarComponent: React.FC = () => {
    const { t } = useTranslation();
    const { user } = useUser();

    const items: NavItem[] = [
        { text: t("nav.free_wheel") },
        { href: "/games/roulette", text: t("games.roulette.name") },
        { text: t("games.blackjack.name") },
        { text: t("games.poker.name") },
        { text: t("games.bingo.name") },
        { text: t("nav.favorites"), pushRight: true },
    ];

    const auth: AuthLink[] = user
        ? [
              { href: "/dashboard", text: t("user_dashboard.panel_name") },
              ...(user.admin
                  ? [{ href: "/admin", text: t("admin_dashboard.panel_name") }]
                  : []),
              { href: "/logout", text: t("main_dashboard.logout") },
          ]
        : [
              { href: "/register", text: t("main_dashboard.register") },
              { href: "/login", text: t("main_dashboard.login") },
          ];

    return <HeaderComponent items={items} auth={auth} />;
};

export const UserNavbarComponent: React.FC = () => {
    const { t } = useTranslation();

    return (
        <HeaderComponent
            items={[
                { href: "/", text: t("dashboards.return_to_main_page") },
                { href: "/dashboard", text: t("user_dashboard.panel_name") },
                {
                    href: "/dashboard/update_info",
                    text: t("user_dashboard.update_data"),
                },
                { href: "/dashboard/topup", text: t("user_dashboard.top_up") },
            ]}
            auth={[{ href: "/logout", text: t("main_dashboard.logout") }]}
        />
    );
};

export const AdminNavbarComponent: React.FC = () => {
    const { t } = useTranslation();

    return (
        <HeaderComponent
            showTopUp={false}
            items={[
                { href: "/", text: t("dashboards.return_to_main_page") },
                {
                    href: "/admin/users",
                    text: t("admin_dashboard.user_manager"),
                },
            ]}
            auth={[{ href: "/logout", text: t("main_dashboard.logout") }]}
        />
    );
};
