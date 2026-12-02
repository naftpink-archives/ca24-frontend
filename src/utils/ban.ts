import { ApiError } from "./api";

export interface BanInfo {
    id: number;
    reason: string;
    /** UNIX seconds, or null for a permanent ban. */
    expires: number | null;
    /** UNIX seconds. */
    created_at: number;
    /** Only present in the admin list. */
    username?: string;
    banned_by?: string;
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
    typeof value === "object" && value !== null;

/** The ban described by an error response, if the account is banned. */
export const getBan = (error: unknown): BanInfo | null => {
    if (
        error instanceof ApiError &&
        error.status === 403 &&
        isRecord(error.data) &&
        error.data.banned === true &&
        isRecord(error.data.ban)
    ) {
        return error.data.ban as unknown as BanInfo;
    }
    return null;
};
