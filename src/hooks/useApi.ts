import { useCallback, useEffect, useState } from "react";
import { ApiError } from "../utils/api";

interface ApiState<T> {
    data: T | null;
    error: string | null;
    loading: boolean;
    /** Fetch again, keeping the current data on screen meanwhile. */
    reload: () => void;
}

/**
 * Loads data when the component mounts or `key` changes. `load` may change
 * identity between renders; only `key` decides when to refetch.
 */
export const useApi = <T>(load: () => Promise<T>, key: string): ApiState<T> => {
    const [data, setData] = useState<T | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [version, setVersion] = useState(0);

    useEffect(() => {
        let cancelled = false;
        setLoading(true);
        load()
            .then((result) => {
                if (cancelled) return;
                setData(result);
                setError(null);
            })
            .catch((err) => {
                if (cancelled) return;
                setError(err instanceof ApiError ? err.message : String(err));
            })
            .finally(() => {
                if (!cancelled) setLoading(false);
            });
        return () => {
            cancelled = true;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [key, version]);

    const reload = useCallback(() => setVersion((v) => v + 1), []);

    return { data, error, loading, reload };
};
