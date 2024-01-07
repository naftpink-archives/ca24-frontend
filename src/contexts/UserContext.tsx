import React, {
    createContext,
    FC,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from "react";

interface UserInt {
    id: number;
    email: string;
    username: string;
    balance: number;
    admin: boolean;
    created_at: number;
    updated_at: number;
}

interface UserContextProps {
    user: UserInt | null;
    setUser: React.Dispatch<React.SetStateAction<UserInt | null>>;
    setModbyscript: React.Dispatch<React.SetStateAction<boolean>>;
    modbyscript: boolean;
}

const UserContext = createContext<UserContextProps | undefined>(undefined);

export type { UserInt, UserContextProps };

interface UserProviderProps {
    children: ReactNode;
}

export const useUser = () => {
    const context: UserContextProps | undefined = useContext(UserContext);
    if (!context) {
        throw new Error("useUser can be only used within UserProvider");
    }
    return context;
};

const UserProvider: FC<UserProviderProps> = ({ children }) => {
    const [modbyscript, setModbyscript] = useState(false);
    const [user, setUser] = useState<UserInt | null>(
        JSON.parse(localStorage.getItem("user")!!),
    );

    const revalidateData = (newData: string | null): boolean => {
        const token = localStorage.getItem("token");
        const headers: HeadersInit = {
            Authorization: token ? `${token}` : "",
        };
        console.log(`${process.env.PUBLIC_API_URL}`);
        fetch(`${process.env.PUBLIC_API_URL}/get_info/`, {
            //to fix
            method: "GET",
            headers,
        })
            .then((response) => response.json())
            .then((response) => {
                if (JSON.stringify(response) === newData) {
                    return false;
                }
            });
        return true;
    };

    const handlelocalStorage = (event: StorageEvent) => {
        if (event.key == "user") {
            if (modbyscript) return;
            if (!localStorage.getItem("user")) return;
            if (!localStorage.getItem("token")) return;
            if (
                event.newValue!!.length === 0 ||
                localStorage.getItem("user")!!.length === 0
            )
                return;
            const originalData = JSON.parse(localStorage.getItem("user")!!);
            const newData = JSON.parse(event.newValue!!);
            if (originalData.length !== 0) {
                if (originalData !== newData) {
                    console.log("Data changed! Sending request to server...");
                    if (revalidateData(newData)) {
                        setUser(null);
                        localStorage.removeItem("user");
                        localStorage.removeItem("token");
                    }
                }
            }
        }
    };

    useEffect(() => {
        window.addEventListener("storage", handlelocalStorage);
        return () => {
            window.removeEventListener("storage", handlelocalStorage);
        };
    }, [user]);

    return (
        <UserContext.Provider
            value={{ user, setUser, setModbyscript, modbyscript }}
        >
            {children}
        </UserContext.Provider>
    );
};

export { UserProvider, UserContext };
