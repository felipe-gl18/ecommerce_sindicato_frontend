export async function apiFetch<T>(
  path: string,
  options?: RequestInit,
): Promise<T> {
  const apiURL = import.meta.env.VITE_API_URL;
  const response = await fetch(`${apiURL}${path}`, {
    credentials: "include",
    headers: {
      accept: "application/json",
      "content-type": "application/json",
      ...options?.headers,
    },
    ...options,
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let data: any = null;

  try {
    data = await response.json();
  } catch {
    // pode não ter body
  }

  if (!response.ok) {
    throw data ?? { message: "Unknown error" };
  }

  return data as T;
}
