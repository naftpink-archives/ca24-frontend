import React from "react";
import { Navigate } from "react-router-dom";

const LogoutPage: React.FC = () => {
    if (localStorage.getItem("user")) localStorage.removeItem("user");
    if (localStorage.getItem("token")) localStorage.removeItem("token");
    return (
        <>
            <Navigate replace to="/" />
        </>
    );
};

export default LogoutPage;
