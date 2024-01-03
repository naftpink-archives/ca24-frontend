import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { RxHamburgerMenu } from "react-icons/rx";
import { AiOutlineClose } from "react-icons/ai";
import { useUser } from "../contexts/UserContext";

export const DefaultNavbarComponent: React.FC = () => {
    const { t } = useTranslation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { user } = useUser();

    return (
        <>
            <nav className="flex justify-between items-center max-container bg-blue-800">
                <img src="/logo.png" className="max-w-16" alt="logo" />
                <ul className="flex-1 flex justify-center items-center gap-16 max-lg:hidden">
                    <li key="Home">
                        <a
                            href="/"
                            className="font-montserrat leading-normal text-lg text-slate-gray"
                        >
                            {t("main_dashboard.home")}
                        </a>
                    </li>
                    {!user && (
                        <>
                            <li key="Login">
                                <a
                                    href="/login"
                                    className="font-montserrat leading-normal text-lg text-slate-gray"
                                >
                                    {t("main_dashboard.login")}
                                </a>
                            </li>
                            <li key="Register">
                                <a
                                    href="/register"
                                    className="font-montserrat leading-normal text-lg text-slate-gray"
                                >
                                    {t("main_dashboard.register")}
                                </a>
                            </li>
                        </>
                    )}
                    {user && (
                        <li key="dashboard">
                            <a
                                href="/dashboard"
                                className="font-montserrat leading-normal text-lg text-slate-gray"
                            >
                                {t("user_dashboard.panel_name")}
                            </a>
                        </li>
                    )}
                    {user?.admin && (
                        <li key="admin_dashboard">
                            <a
                                href="/admin"
                                className="font-montserrat leading-normal text-lg text-slate-gray"
                            >
                                {t("admin_dashboard.panel_name")}
                            </a>
                        </li>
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
                            <li>
                                <a
                                    href="/"
                                    className="font-montserrat leading-normal text-lg text-slate-gray"
                                >
                                    {t("main_dashboard.home")}
                                </a>
                            </li>
                            {!user && (
                                <>
                                    <li>
                                        <a
                                            href="/login"
                                            className="font-montserrat leading-normal text-lg text-slate-gray"
                                        >
                                            {t("main_dashboard.login")}
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href="/register"
                                            className="font-montserrat leading-normal text-lg text-slate-gray"
                                        >
                                            {t("main_dashboard.register")}
                                        </a>
                                    </li>
                                </>
                            )}
                            {user && (
                                <li>
                                    <a
                                        href="/dashboard"
                                        className="font-montserrat leading-normal text-lg text-slate-gray"
                                    >
                                        {t("user_dashboard.panel_name")}
                                    </a>
                                </li>
                            )}
                            {user?.admin && (
                                <li>
                                    <a
                                        href="/admin"
                                        className="font-montserrat leading-normal text-lg text-slate-gray"
                                    >
                                        {t("admin_dashboard.panel_name")}
                                    </a>
                                </li>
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
    return (
        <nav className="bg-body-tertiary">
            <div>
                {/*<Navbar.Brand href="/dashboard">
                    Aneta24 - {t("user_dashboard.panel_name")}
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link href="/">
                            {t("dashboards.return_to_main_page")}
                        </Nav.Link>
                        <Nav.Link href="/dashboard/topup">
                            {t("user_dashboard.top_up")}
                        </Nav.Link>
                        {/* <Nav.Link href="/register">Register</Nav.Link> */}
            </div>
        </nav>
    );
};
