import React, { lazy, Suspense } from "react";
import { Outlet } from "react-router-dom";
import { DefaultNavbarComponent } from "../components/NavBarComponent";

const FooterComponent = lazy(() => import("../components/FooterComponent"));

const RootLayout: React.FC = () => {
    return (
        <div className="App">
            <header>
                <DefaultNavbarComponent />
            </header>
            <main>
                <Outlet />
            </main>
            <Suspense fallback={<div>Loading...</div>}>
                <FooterComponent />
            </Suspense>
        </div>
    );
};

export default RootLayout;
