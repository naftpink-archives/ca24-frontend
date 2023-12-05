import React, {JSX} from 'react';
import {Outlet} from 'react-router-dom';
import FooterComponent from "../components/FooterComponent";
import {AdminNavbarComponent} from "../components/NavBarComponent";
import {Helmet} from "react-helmet";

const adminLayout = (): JSX.Element => {
    return (
        <div className="App">
            <Helmet>
                <title>Aneta24 - Admin Dashboard</title>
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

export default adminLayout;