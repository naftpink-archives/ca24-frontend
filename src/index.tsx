import "./main.css";
import "./i18n/i18n";
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import reportWebVitals from "./reportWebVitals"; //DEBUG
import { disableReactDevTools } from "@fvilers/disable-react-devtools";
import { UserProvider } from "./contexts/UserContext";
import { HelmetProvider } from "react-helmet-async";
import {
    HeartbeatContext,
    HeartbeatProvider,
} from "./contexts/HeartbeatContext";

const root = ReactDOM.createRoot(
    document.getElementById("root") as HTMLElement,
);

if (process.env.NODE_ENV !== "development") {
    disableReactDevTools();
}

/*
<React.StrictMode>
        <HelmetProvider>
            <UserProvider>
                <HeartbeatProvider>
                    <App />
                </HeartbeatProvider>
            </UserProvider>
        </HelmetProvider>
    </React.StrictMode>,
*/

root.render(
    <HelmetProvider>
        <UserProvider>
            <HeartbeatProvider>
                <App />
            </HeartbeatProvider>
        </UserProvider>
    </HelmetProvider>,
);

if (process.env.NODE_ENV === "development") {
    //DEBUG
    reportWebVitals(console.log);
}
