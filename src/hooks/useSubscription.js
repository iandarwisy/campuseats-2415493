import { useEffect, useState } from "react";

// One hook for any "subscribeTo..." service function. deps = the arguments it needs.
export function useSubscription(subscribe, deps, initial = null) {
  const [data, setData] = useState(initial);
  const [loadedKey, setLoadedKey] = useState(null);
  const [error, setError] = useState(null);

  const ready = !deps.some((d) => d == null);
  const depsKey = JSON.stringify(deps);

  useEffect(() => {
    if (!ready) return; // wait until e.g. user.uid exists
    const unsubscribe = subscribe(
      ...deps,
      (value) => {
        setData(value);
        setError(null);
        setLoadedKey(depsKey);
      },
      (err) => {
        setError(err.message);
        setLoadedKey(depsKey);
      },
    );
    return unsubscribe;
  }, [depsKey]);

  const loading = !ready || loadedKey !== depsKey;
  return { data, loading, error };
}
