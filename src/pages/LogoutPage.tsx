import React from "react";
import { Navigate } from "react-router-dom";
import { useUser } from "../contexts/UserContext";

const LogoutPage: React.FC = () => {
    const { setModbyscript, setUser, user } = useUser();
    setModbyscript(true);
    if (localStorage.getItem("token")) localStorage.removeItem("token");
    if (localStorage.getItem("user")) localStorage.removeItem("user");
    if (user) setUser(undefined);
    setModbyscript(false);
    return (
        <>
            <Navigate replace to="/" />
        </>
    );
};

export default LogoutPage;
