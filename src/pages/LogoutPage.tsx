import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../contexts/UserContext";

const LogoutPage: React.FC = () => {
    const navigate = useNavigate();
    const { setUser, user, setModbyscript } = useUser();

    useEffect(() => {
        setModbyscript(true);
        if (localStorage.getItem("user")) localStorage.removeItem("user");
        if (localStorage.getItem("token")) localStorage.removeItem("token");
        if (user) setUser(null);
        setModbyscript(false);
        navigate("/");
    }, []);

    return <></>;
};

export default LogoutPage;
