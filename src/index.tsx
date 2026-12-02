import "./main.css";
import "./i18n/i18n";
import ReactDOM from "react-dom/client";
import App from "./App";
import { UserProvider } from "./contexts/UserContext";
import { HelmetProvider } from "react-helmet-async";
import { applyTheme, getStoredTheme } from "./utils/theme";

applyTheme(getStoredTheme());

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
    <HelmetProvider>
        <UserProvider>
            <App />
        </UserProvider>
    </HelmetProvider>,
);
