import { UserInt, useUser } from "../contexts/UserContext";

/**
 * The signed-in user, for components rendered only behind an auth guard
 * (see AppRouter). Throws instead of forcing callers to use `user!`.
 */
export const useRequiredUser = (): UserInt => {
    const { user } = useUser();
    if (!user) {
        throw new Error("useRequiredUser used while signed out");
    }
    return user;
};
