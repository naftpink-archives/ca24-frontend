import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useUser } from "../contexts/UserContext";
import { request } from "../utils/api";

// Signs out. With ?all=1 the server first revokes every token of the account,
// so other devices are signed out too.
const LogoutPage = () => {
    const navigate = useNavigate();
    const [params] = useSearchParams();
    const { logout } = useUser();
    const everywhere = params.get("all") === "1";

    useEffect(() => {
        const finish = () => {
            logout();
            navigate("/", { replace: true });
        };
        if (everywhere) {
            // Sign out locally even if the request fails (e.g. offline).
            request("auth", "/logout_all/", { method: "POST" }).then(
                finish,
                finish,
            );
        } else {
            finish();
        }
    }, [everywhere, logout, navigate]);

    return null;
};

export default LogoutPage;
