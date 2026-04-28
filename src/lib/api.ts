export async function apiFetch<T>(
  path: string,
  options?: RequestInit,
): Promise<T> {
  const apiURL = import.meta.env.VITE_API_URL;
  const response = await fetch(`${apiURL}${path}`, {
    ...options,
    credentials: "include",
    headers: {
      accept: "application/json",
      "content-type": "application/json",
      ...(options?.headers || {}),
    },
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let data: any = null;

  try {
    data = await response.json();
  } catch {
    // pode não ter body
  }

  if (!response.ok) {
    const message =
      data?.message ||
      data?.error ||
      `Request failed with status ${response.status}`;

    // ✅ SEMPRE lança Error
    throw new Error(message);
  }

  return data as T;
}
