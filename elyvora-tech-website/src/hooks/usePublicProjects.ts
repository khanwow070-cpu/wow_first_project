import { useEffect, useState } from "react";
import { API_BASE } from "../lib/api";
import { mapProject, type ApiRow } from "../lib/mappers";
import { projects as fallbackProjects, type Project } from "../data/projects";

// Unlike the other lists, an empty array from the API is a real answer
// (the portfolio is genuinely empty). The static fallback is empty too,
// so a failed request simply leaves the portfolio empty.
export function usePublicProjects() {
  const [projects, setProjects] = useState<Project[]>(fallbackProjects);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch(`${API_BASE}/api/public/projects`, {
          signal: controller.signal,
          cache: "no-store",
        });
        if (!response.ok) throw new Error(`Projects API returned ${response.status}`);
        const rows: unknown = await response.json();
        if (!Array.isArray(rows)) throw new Error("Projects API returned an invalid response");
        setProjects((rows as ApiRow[]).map(mapProject));
        setError("");
      } catch (cause) {
        if (cause instanceof Error && cause.name === "AbortError") return;
        console.error("Public projects could not be loaded:", cause);
        setError("Projects could not be loaded. Please refresh the page or contact us for details.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    load();
    return () => controller.abort();
  }, []);

  return { projects, loading, error };
}
