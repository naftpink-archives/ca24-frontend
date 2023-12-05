import React from 'react';
import {Outlet} from 'react-router-dom';
import FooterComponent from "../components/FooterComponent";
import {AdminNavbarComponent} from "../components/NavBarComponent";
import {Helmet} from "react-helmet";
import {useTranslation} from "react-i18next";

const AdminLayout: React.FC = () => {
    const [t] = useTranslation();
    return (
        <div className="App">
            <Helmet>
                <title>Aneta24 - {t('admin_dashboard.panel_name')}</title>
            </Helmet>
            <header>
                <AdminNavbarComponent/>
            </header>
            <main>
                <Outlet/>
            </main>
            <FooterComponent/>
        </div>
    )
}

export default AdminLayout;