import React from 'react';
import {Outlet} from 'react-router-dom';
import FooterComponent from "../components/FooterComponent";
import {UserNavbarComponent} from "../components/NavBarComponent";
import {Helmet} from "react-helmet";
import {useTranslation} from "react-i18next";

const UserLayout: React.FC = () => {
    const { t } = useTranslation();
    return (
        <div className="App">
            <Helmet>
                <title>Aneta24 - {t('user_dashboard.panel_name')}</title>
            </Helmet>
            <header>
                <UserNavbarComponent/>
            </header>
            <main>
                <Outlet/>
            </main>
            <FooterComponent/>
        </div>
    )
}

export default UserLayout;