import React, { createContext, FC, ReactNode, useEffect } from "react";
import { useUser } from "./UserContext";

const HEARTBEAT_timeout: number = 15000;

interface HeartbeatProviderProps {
    children: ReactNode;
}

interface HeartbeatContextProps {
    HEARTBEAT_timeout: number;
}

const HeartbeatContext = createContext<HeartbeatContextProps>({
    HEARTBEAT_timeout,
});

const HeartbeatProvider: FC<HeartbeatProviderProps> = ({ children }) => {
    const { user, setUser, setModbyscript, modbyscript } = useUser();

    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
        event.preventDefault();
        event.returnValue = true;
    };

    const sendHeartbeat = async () => {
        if (!user) return;
        if (modbyscript) return;
        const token = localStorage.getItem("token");
        if (!token) {
            return;
        }
        try {
            console.log("Sending heartbeat");
            window.addEventListener("beforeunload", handleBeforeUnload);
            const response = await fetch(
                `${process.env.PUBLIC_API_URL}/get_info/`,
                {
                    method: "GET",
                    headers: {
                        Authorization: token,
                    },
                },
            );
            if (!response.ok) {
                console.error("Error fetching user data");
                return;
            }
            const userData = await response.json();
            // console.log(userData);
            setModbyscript(true);
            setUser(userData);
            localStorage.setItem("user", JSON.stringify(userData));
            setModbyscript(false);
            window.removeEventListener("beforeunload", handleBeforeUnload);
            console.log("Received heartbeat");
        } catch (error) {
            console.error("Error while sending heartbeat:", error);
            if (localStorage.getItem("user")) {
                setModbyscript(true);
                localStorage.removeItem("user");
                setUser(undefined);
                setModbyscript(false);
            }
            if (localStorage.getItem("token")) {
                setModbyscript(true);
                localStorage.removeItem("token");
                setModbyscript(false);
            }
            if (!window.location.href.includes("/errors/service_not_available"))
                window.location.replace("/errors/service_not_available");
        }
    };

    useEffect(() => {
        const interval = setInterval(() => {
            sendHeartbeat();
        }, HEARTBEAT_timeout);
        return () => clearInterval(interval);
    }, [user]);

    return (
        <HeartbeatContext.Provider value={{ HEARTBEAT_timeout }}>
            {children}
        </HeartbeatContext.Provider>
    );
};

export { HeartbeatProvider, HeartbeatContext };
