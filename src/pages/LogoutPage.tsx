import React from "react";
import { Navigate } from "react-router-dom";

// @ts-ignore
const LogoutPage: React.FC = () => {
    localStorage.removeItem("token");
    return (
        <>
            <Navigate replace to="/" />
        </>
    );
};

export default LogoutPage;
