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
            setModbyscript(true);
            if (localStorage.getItem("token")) localStorage.removeItem("token");
            if (localStorage.getItem("user")) localStorage.removeItem("user");
            if (user) setUser(null);
            setModbyscript(false);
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
