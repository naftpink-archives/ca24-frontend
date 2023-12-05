import React, {JSX} from 'react';
import {Outlet} from 'react-router-dom';
import FooterComponent from "../components/FooterComponent";
import {UserNavbarComponent} from "../components/NavBarComponent";
import {Helmet} from "react-helmet";

const userLayout = (): JSX.Element => {
    return (
        <div className="App">
            <Helmet>
                <title>Aneta24 - User Dashboard</title>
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

export default userLayout;