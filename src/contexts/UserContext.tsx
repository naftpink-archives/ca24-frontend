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
    created_at: Date;
}

interface UserContextProps {
    user: UserInt | null;
    setUser: React.Dispatch<React.SetStateAction<any>>;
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
    const [user, setUser] = useState<UserInt | null>(
        JSON.parse(localStorage.getItem("user")!!),
    );

    useEffect(() => {
        //add protection against localStorage modification
    }, [user]);

    return (
        <UserContext.Provider value={{ user, setUser }}>
            {children}
        </UserContext.Provider>
    );
};

export { UserProvider, UserContext };
