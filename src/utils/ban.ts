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

/** The ban inside a "banned" response body, if there is one. */
export const banFromBody = (data: unknown): BanInfo | null =>
    isRecord(data) && data.banned === true && isRecord(data.ban)
        ? (data.ban as unknown as BanInfo)
        : null;

/** The ban described by an error response, if the account is banned. */
export const getBan = (error: unknown): BanInfo | null =>
    error instanceof ApiError && error.status === 403
        ? banFromBody(error.data)
        : null;
