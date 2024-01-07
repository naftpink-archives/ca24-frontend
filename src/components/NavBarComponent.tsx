import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { RxHamburgerMenu } from "react-icons/rx";
import { AiOutlineClose } from "react-icons/ai";
import { useUser } from "../contexts/UserContext";
import NavItemComponent from "./NavItemComponent";

export const DefaultNavbarComponent: React.FC = () => {
    const { t } = useTranslation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { user } = useUser();

    return (
        <>
            <nav className="flex justify-between items-center max-container bg-[#171717]">
                <img src="/logo.png" className="max-w-16" alt="logo" />
                <ul className="flex-1 flex justify-center items-center gap-16 max-lg:hidden">
                    <NavItemComponent
                        href="/"
                        text={t("main_dashboard.home")}
                    />
                    {!user && (
                        <>
                            <NavItemComponent
                                href="/login"
                                text={t("main_dashboard.login")}
                            />
                            <NavItemComponent
                                href="/register"
                                text={t("main_dashboard.register")}
                            />
                        </>
                    )}
                    {user && (
                        <>
                            <NavItemComponent
                                href="/dashboard"
                                text={t("user_dashboard.panel_name")}
                            />
                            <NavItemComponent
                                href="/logout"
                                text={t("main_dashboard.logout")}
                            />
                        </>
                    )}
                    {user?.admin && (
                        <NavItemComponent
                            href="/admin"
                            text={t("admin_dashboard.panel_name")}
                        />
                    )}
                </ul>
                <div
                    className="hidden max-lg:block cursor-pointer"
                    onClick={() => {
                        setIsMenuOpen(!isMenuOpen);
                    }}
                >
                    <RxHamburgerMenu className="text-4xl" />
                </div>
            </nav>
            {isMenuOpen && (
                <div>
                    <nav className="fixed top-0 right-0 left-0 bottom-0 lg:bottom-auto bg-neutral-900">
                        <div
                            className="hidden max-lg:block fixed right-0  px-8 py-4 cursor-pointer"
                            onClick={() => {
                                setIsMenuOpen(!isMenuOpen);
                            }}
                        >
                            <AiOutlineClose className="text-4xl" />
                        </div>
                        <ul className=" lg:hidden flex flex-col items-center justify-center h-full ">
                            <NavItemComponent
                                href="/"
                                text={t("main_dashboard.home")}
                            />
                            {!user && (
                                <>
                                    <NavItemComponent
                                        href="/login"
                                        text={t("main_dashboard.login")}
                                    />
                                    <NavItemComponent
                                        href="/register"
                                        text={t("main_dashboard.register")}
                                    />
                                </>
                            )}
                            {user && (
                                <>
                                    <NavItemComponent
                                        href="/dashboard"
                                        text={t("user_dashboard.panel_name")}
                                    />
                                    <NavItemComponent
                                        href="/logout"
                                        text={t("main_dashboard.logout")}
                                    />
                                </>
                            )}
                            {user?.admin && (
                                <NavItemComponent
                                    href="/admin"
                                    text={t("admin_dashboard.panel_name")}
                                />
                            )}
                        </ul>
                    </nav>
                </div>
            )}
        </>
    );
};

export const UserNavbarComponent: React.FC = () => {
    const { t } = useTranslation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { user } = useUser();
    return (
        <>
            <nav className="flex justify-between items-center max-container bg-[#171717]">
                <img src="/logo.png" className="max-w-16" alt="logo" />
                <ul className="flex-1 flex justify-center items-center gap-16 max-lg:hidden">
                    <NavItemComponent
                        href="/"
                        text={t("dashboards.return_to_main_page")}
                    />
                    <NavItemComponent
                        href="/dashboard"
                        text={t("user_dashboard.panel_name")}
                    />
                    <NavItemComponent
                        href="/dashboard/update_info"
                        text={t("user_dashboard.update_data")}
                    />
                    <NavItemComponent
                        href="/dashboard/topup"
                        text={t("user_dashboard.top_up")}
                    />
                </ul>
                <div
                    className="hidden max-lg:block cursor-pointer"
                    onClick={() => {
                        setIsMenuOpen(!isMenuOpen);
                    }}
                >
                    <RxHamburgerMenu className="text-4xl" />
                </div>
            </nav>
            {isMenuOpen && (
                <div>
                    <nav className="fixed top-0 right-0 left-0 bottom-0 lg:bottom-auto bg-neutral-900">
                        <div
                            className="hidden max-lg:block fixed right-0  px-8 py-4 cursor-pointer"
                            onClick={() => {
                                setIsMenuOpen(!isMenuOpen);
                            }}
                        >
                            <AiOutlineClose className="text-4xl" />
                        </div>
                        <ul className=" lg:hidden flex flex-col items-center justify-center h-full ">
                            <NavItemComponent
                                href="/"
                                text={t("dashboards.return_to_main_page")}
                            />
                            <NavItemComponent
                                href="/dashboard"
                                text={t("user_dashboard.panel_name")}
                            />
                            <NavItemComponent
                                href="/dashboard/update_info"
                                text={t("user_dashboard.update_data")}
                            />
                            <NavItemComponent
                                href="/dashboard/topup"
                                text={t("user_dashboard.top_up")}
                            />
                        </ul>
                    </nav>
                </div>
            )}
        </>
    );
};

export const AdminNavbarComponent: React.FC = () => {
    const { t } = useTranslation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { user } = useUser();
    return (
        <>
            <nav className="flex justify-between items-center max-container bg-[#171717]">
                <img src="/logo.png" className="max-w-16" alt="logo" />
                <ul className="flex-1 flex justify-center items-center gap-16 max-lg:hidden">
                    <NavItemComponent
                        href="/"
                        text={t("dashboards.return_to_main_page")}
                    />
                    <NavItemComponent
                        href="/admin/users"
                        text={t("admin_dashboard.user_manager")}
                    />
                </ul>
                <div
                    className="hidden max-lg:block cursor-pointer"
                    onClick={() => {
                        setIsMenuOpen(!isMenuOpen);
                    }}
                >
                    <RxHamburgerMenu className="text-4xl" />
                </div>
            </nav>
            {isMenuOpen && (
                <div>
                    <nav className="fixed top-0 right-0 left-0 bottom-0 lg:bottom-auto bg-neutral-900">
                        <div
                            className="hidden max-lg:block fixed right-0  px-8 py-4 cursor-pointer"
                            onClick={() => {
                                setIsMenuOpen(!isMenuOpen);
                            }}
                        >
                            <AiOutlineClose className="text-4xl" />
                        </div>
                        <ul className=" lg:hidden flex flex-col items-center justify-center h-full ">
                            <NavItemComponent
                                href="/"
                                text={t("dashboards.return_to_main_page")}
                            />
                            <NavItemComponent
                                href="/admin/users"
                                text={t("admin_dashboard.user_manager")}
                            />
                        </ul>
                    </nav>
                </div>
            )}
        </>
    );
};
