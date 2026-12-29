import { useEffect, useState } from "react";
import { API_BASE } from "../lib/api";
import type { ApiRow } from "../lib/mappers";

// Live rows win. Including an empty list, which is a real answer (the
// admin deleted everything, so the section must clear). The static
// fallback only stays when the API cannot be reached at all, so the
// site never renders empty just because the server is down.
export function usePublicList<T>(
  path: string,
  fallback: T[],
  mapper: (row: ApiRow) => T
) {
  const [items, setItems] = useState<T[]>(fallback);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch(`${API_BASE}${path}`, {
          signal: controller.signal,
          cache: "no-store",
        });
        if (!response.ok) throw new Error(`API returned ${response.status}`);
        const rows: unknown = await response.json();
        if (Array.isArray(rows)) {
          setItems((rows as ApiRow[]).map(mapper));
        }
      } catch (cause) {
        if (cause instanceof Error && cause.name !== "AbortError") {
          console.error(`Public data could not be loaded (${path}):`, cause);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    load();
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path]);

  return { items, loading };
}
