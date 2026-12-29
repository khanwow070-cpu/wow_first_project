// Single source of truth for the backend API base URL.
//
// Priority:
// 1. VITE_API_URL env (e.g. production or remote API)
// 2. Same machine that served this site (http://<hostname>:8787). This keeps
//    working if the site is opened via localhost, 127.0.0.1 or a LAN address,
//    unlike a hard-coded "localhost" which breaks on every non-local machine.
// 3. localhost fallback.

function resolveApiBase(): string {
  const fromEnv = import.meta.env.VITE_API_URL as string | undefined;
  if (fromEnv && String(fromEnv).trim()) {
    return String(fromEnv).trim().replace(/\/$/, "");
  }

  if (typeof window !== "undefined" && window.location?.hostname) {
    return `http://${window.location.hostname}:8787`;
  }

  return "http://localhost:8787";
}

export const API_BASE = resolveApiBase();

/** POST JSON to a public endpoint. Throws an Error carrying the server's
 *  message (or a network message) so forms can show an honest error and
 *  only display success when the request truly succeeded. */
export async function postPublic(path: string, payload: Record<string, unknown>): Promise<unknown> {
  const response = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    const message =
      data && typeof data === "object" && "error" in data
        ? String((data as { error: unknown }).error)
        : `Request failed (${response.status})`;
    throw new Error(message);
  }
  return data;
}

/** Best-effort error message from an unknown thrown value. */
export function errorMessage(cause: unknown, fallback: string): string {
  return cause instanceof Error && cause.message ? cause.message : fallback;
}
