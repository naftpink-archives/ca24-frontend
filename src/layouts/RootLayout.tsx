import React, { lazy, Suspense } from "react";
import { Outlet } from "react-router-dom";
import BanNoticeComponent from "../components/BanNoticeComponent";
import { DefaultNavbarComponent } from "../components/NavBarComponent";

const FooterComponent = lazy(() => import("../components/FooterComponent"));

const RootLayout: React.FC = () => {
    return (
        <div id="App" className="flex min-h-screen flex-col bg-page text-ink">
            <DefaultNavbarComponent />
            <BanNoticeComponent />
            <main className="max-container flex-1 py-4 sm:py-6">
                <Outlet />
            </main>
            <Suspense
                fallback={<div className="p-4 text-center">Loading...</div>}
            >
                <FooterComponent />
            </Suspense>
        </div>
    );
};

export default RootLayout;
