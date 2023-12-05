import React from 'react';
import {Outlet} from 'react-router-dom';
import {DefaultNavbarComponent} from "../components/NavBarComponent";
import FooterComponent from "../components/FooterComponent";

const RootLayout: React.FC = () => {
    return (
        <div className="App">
            <header>
                <DefaultNavbarComponent/>
            </header>
            <main>
                <Outlet/>
            </main>
            <FooterComponent/>
        </div>
    )
}

export default RootLayout;