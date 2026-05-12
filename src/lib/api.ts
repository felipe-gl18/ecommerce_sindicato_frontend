export async function apiFetch<T>(
  path: string,
  options?: RequestInit,
  onFeedback?: (error: Error) => void,
): Promise<T> {
  const apiURL = import.meta.env.VITE_API_URL;

  try {
    const response = await fetch(`${apiURL}${path}`, {
      ...options,
      credentials: "include",
      headers: {
        accept: "application/json",
        "content-type": "application/json",
        ...(options?.headers || {}),
      },
    });

    let data: unknown = null;

    try {
      data = await response.json();
    } catch {
      // sem body
    }

    if (!response.ok) {
      const message =
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (data as any)?.message ||
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (data as any)?.error ||
        `Request failed with status ${response.status}`;
      const error = new Error(message);
      if (error.message === "Payment account not connected")
        window.location.href = "/home/payment-provider-not-found";
      if (onFeedback) {
        onFeedback(error); // chama a função de feedback
      }
      throw error; // relança o erro para quem chamou
    }

    return data as T;
  } catch (error) {
    if (error instanceof Error && onFeedback) {
      onFeedback(error);
    }
    throw error;
  }
}
