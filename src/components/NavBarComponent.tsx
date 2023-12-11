import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import React from "react";
import { useTranslation } from "react-i18next";

export const DefaultNavbarComponent: React.FC = () => {
    const { t } = useTranslation();
    return (
        <Navbar expand="lg" className="bg-body-tertiary">
            <Container>
                <Navbar.Brand href="/">Aneta24</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link href="/">{t("main_dashboard.home")}</Nav.Link>
                        <Nav.Link href="/login">
                            {t("main_dashboard.login")}
                        </Nav.Link>
                        <Nav.Link href="/register">
                            {t("main_dashboard.register")}
                        </Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export const AdminNavbarComponent: React.FC = () => {
    const { t } = useTranslation();
    return (
        <Navbar expand="lg" className="bg-body-tertiary">
            <Container>
                <Navbar.Brand href="/">
                    Aneta24 - {t("admin_dashboard.panel_name")}
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link href="/">
                            {t("dashboards.return_to_main_page")}
                        </Nav.Link>
                        <Nav.Link href="/admin/users">
                            {t("admin_dashboard.user_manager")}
                        </Nav.Link>
                        {/* <Nav.Link href="/register">Register</Nav.Link> */}
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export const UserNavbarComponent: React.FC = () => {
    const { t } = useTranslation();
    return (
        <Navbar expand="lg" className="bg-body-tertiary">
            <Container>
                <Navbar.Brand href="/dashboard">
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
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};
