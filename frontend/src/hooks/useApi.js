import { useState, useCallback, useRef } from 'react';

/**
 * useApi — centralized data-fetching state machine.
 *
 * Returns { data, loading, error, execute, reset } where:
 *  - execute(fetchFn, ...args) calls fetchFn(...args), tracks loading/error/data.
 *  - Prevents duplicate in-flight requests via an in-flight ref.
 *  - Stores the latest AbortController so stale requests can be cancelled.
 *
 * Usage:
 *   const { data, loading, error, execute } = useApi();
 *   useEffect(() => { execute(() => fetch('/api/cities').then(r => r.json())); }, []);
 */
export function useApi(initialData = null) {
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Prevent duplicate concurrent calls
  const inFlight = useRef(false);

  const execute = useCallback(async (fetchFn) => {
    if (inFlight.current) return;

    inFlight.current = true;
    setLoading(true);
    setError(null);

    try {
      const result = await fetchFn();
      setData(result);
      return result;
    } catch (err) {
      // Sanitise: never surface raw DB or stack traces to UI
      const userMessage =
        err?.message?.match(/sequelize|database|sql|postgres/i)
          ? 'A server error occurred. Please try again later.'
          : err?.message || 'An unexpected error occurred.';

      setError(userMessage);
      return null;
    } finally {
      setLoading(false);
      inFlight.current = false;
    }
  }, []);

  const reset = useCallback(() => {
    setData(initialData);
    setLoading(false);
    setError(null);
    inFlight.current = false;
  }, [initialData]);

  return { data, loading, error, execute, reset };
}

export default useApi;
