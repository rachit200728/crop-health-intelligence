import { useCallback, useEffect, useState } from 'react';
import { getErrorMessage } from '../utils/errors';

export type LoadStatus = 'loading' | 'ready' | 'error';

export function useFetch<T>(load: () => Promise<T>) {
    const [data, setData] = useState<T | null>(null);
    const [status, setStatus] = useState<LoadStatus>('loading');
    const [error, setError] = useState('');
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        let cancelled = false;
        load()
            .then((result) => {
                if (cancelled) return;
                setData(result);
                setStatus('ready');
            })
            .catch((err) => {
                if (cancelled) return;
                setError(getErrorMessage(err));
                setStatus('error');
            });
        return () => {
            cancelled = true;
        };
    }, [load, attempt]);

    const retry = useCallback(() => {
        setStatus('loading');
        setAttempt((n) => n + 1);
    }, []);

    return { data, setData, status, error, retry };
}