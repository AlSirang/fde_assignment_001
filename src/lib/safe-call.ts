export const NETWORK_ERROR = "Couldn't reach the server. Check your connection and try again.";

// Runs a server action from the browser. If the request itself fails (offline,
// server down), the action throws instead of returning; turn that into the same
// { error } shape so the UI shows a message and never gets stuck mid-save.
export async function safeCall<T extends { error: string | null }>(
  run: () => Promise<T>,
): Promise<T | { error: string }> {
  try {
    return await run();
  } catch (err) {
    console.error("Server action failed:", err);
    return { error: NETWORK_ERROR };
  }
}
