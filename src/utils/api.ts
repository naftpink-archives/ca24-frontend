// Thin wrapper around fetch for the two backend services. It adds the auth
// token, serialises JSON bodies and turns non-2xx responses into ApiError.

export const TOKEN_STORAGE_KEY = "token";

export const tokenStore = {
    get(): string | null {
        try {
            return localStorage.getItem(TOKEN_STORAGE_KEY);
        } catch {
            return null;
        }
    },
    set(token: string): void {
        localStorage.setItem(TOKEN_STORAGE_KEY, token);
    },
    clear(): void {
        try {
            localStorage.removeItem(TOKEN_STORAGE_KEY);
        } catch {
            // nothing to clear when storage is unavailable
        }
    },
};

export class ApiError extends Error {
    constructor(
        readonly status: number,
        message: string,
        /** The parsed error body, when the server sent JSON. */
        readonly data: unknown = null,
    ) {
        super(message);
        this.name = "ApiError";
    }
}

type Service = "auth" | "games";

const baseUrls: Record<Service, string | undefined> = {
    auth: process.env.PUBLIC_API_URL,
    games: process.env.PUBLIC_GAMES_URL,
};

/** The games service websocket: same host as its REST API, ws(s) scheme. */
export const gamesSocketUrl = (): string =>
    `${(baseUrls.games ?? "").replace(/^http/, "ws")}/ws`;

interface RequestOptions {
    method?: "GET" | "POST" | "PUT" | "DELETE";
    /** JSON body. A body without an explicit method defaults to POST. */
    body?: unknown;
    /** Send the stored token. Defaults to true. */
    authenticated?: boolean;
}

export async function request<T>(
    service: Service,
    path: string,
    { method, body, authenticated = true }: RequestOptions = {},
): Promise<T> {
    const headers: Record<string, string> = {};
    if (body !== undefined) {
        headers["Content-Type"] = "application/json";
    }
    const token = authenticated ? tokenStore.get() : null;
    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${baseUrls[service]}${path}`, {
        method: method ?? (body !== undefined ? "POST" : "GET"),
        headers,
        body: body !== undefined ? JSON.stringify(body) : undefined,
    });

    const data: unknown = await response.json().catch(() => null);
    if (!response.ok) {
        const message =
            data !== null &&
            typeof data === "object" &&
            "message" in data &&
            typeof data.message === "string"
                ? data.message
                : response.statusText;
        throw new ApiError(response.status, message, data);
    }
    return data as T;
}
