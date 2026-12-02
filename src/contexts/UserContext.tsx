import React, {
    createContext,
    FC,
    ReactNode,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
} from "react";
import { ApiError, request, TOKEN_STORAGE_KEY, tokenStore } from "../utils/api";
import { BanInfo, getBan } from "../utils/ban";

export interface UserInt {
    id: number;
    email: string;
    username: string;
    balance: number;
    admin: boolean;
    created_at: number;
    updated_at: number;
    /** Only sent to admins looking a user up. */
    ban?: BanInfo | null;
}

type AuthStatus = "loading" | "ready";

export interface UserContextProps {
    /** The signed-in user, or null. Always comes from the server. */
    user: UserInt | null;
    /** "loading" until the stored token (if any) has been checked. */
    status: AuthStatus;
    /** Set when the server ended the session because the account is banned. */
    ban: BanInfo | null;
    dismissBan: () => void;
    /** Store the token, load the user and return it. Throws on failure. */
    login: (token: string) => Promise<UserInt>;
    logout: () => void;
    /** Re-fetch the user (balance, profile). Resolves null if signed out. */
    refreshUser: () => Promise<UserInt | null>;
    /** Replace the user with data the server just returned. */
    setUser: (user: UserInt) => void;
}

const REFRESH_INTERVAL_MS = 15_000;

const UserContext = createContext<UserContextProps | undefined>(undefined);

export const useUser = (): UserContextProps => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error("useUser can only be used within UserProvider");
    }
    return context;
};

const fetchCurrentUser = () => request<UserInt>("auth", "/get_user/");

const UserProvider: FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<UserInt | null>(null);
    const [ban, setBan] = useState<BanInfo | null>(null);
    const [status, setStatus] = useState<AuthStatus>(
        tokenStore.get() ? "loading" : "ready",
    );

    const logout = useCallback(() => {
        tokenStore.clear();
        setUser(null);
    }, []);

    const refreshUser = useCallback(async () => {
        if (!tokenStore.get()) {
            setUser(null);
            return null;
        }
        try {
            const current = await fetchCurrentUser();
            setUser(current);
            return current;
        } catch (error) {
            // A ban, an expired token or a revoked one ends the session. Any
            // other failure (server down, offline) keeps it, so a blip does
            // not log you out.
            const banInfo = getBan(error);
            if (banInfo) {
                logout();
                setBan(banInfo);
            } else if (
                error instanceof ApiError &&
                (error.status === 401 || error.status === 403)
            ) {
                logout();
            }
            return null;
        }
    }, [logout]);

    const dismissBan = useCallback(() => setBan(null), []);

    const login = useCallback(async (token: string) => {
        tokenStore.set(token);
        try {
            const current = await fetchCurrentUser();
            setBan(null);
            setUser(current);
            return current;
        } catch (error) {
            tokenStore.clear();
            throw error;
        }
    }, []);

    // Validate a previously stored token on startup.
    useEffect(() => {
        refreshUser().finally(() => setStatus("ready"));
    }, [refreshUser]);

    // Keep tabs in sync: signing in or out in one tab updates the others.
    useEffect(() => {
        const onStorage = (event: StorageEvent) => {
            if (event.key === TOKEN_STORAGE_KEY) {
                void refreshUser();
            }
        };
        window.addEventListener("storage", onStorage);
        return () => window.removeEventListener("storage", onStorage);
    }, [refreshUser]);

    // Keep the balance fresh while a user is signed in and the tab is visible.
    const isSignedIn = user !== null;
    useEffect(() => {
        if (!isSignedIn) return;
        const timer = setInterval(() => {
            if (document.visibilityState === "visible") {
                void refreshUser();
            }
        }, REFRESH_INTERVAL_MS);
        return () => clearInterval(timer);
    }, [isSignedIn, refreshUser]);

    const value = useMemo(
        () => ({
            user,
            status,
            ban,
            dismissBan,
            login,
            logout,
            refreshUser,
            setUser,
        }),
        [user, status, ban, dismissBan, login, logout, refreshUser],
    );

    return (
        <UserContext.Provider value={value}>{children}</UserContext.Provider>
    );
};

export { UserProvider, UserContext };
