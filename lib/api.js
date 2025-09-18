const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "";

async function request(path, { method = "GET", body, headers = {} } = {}) {
  const url = path.startsWith("http") ? path : `${BASE_URL}${path}`;
  const res = await fetch(url, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const contentType = res.headers.get("content-type") || "";
  const isJson = contentType.includes("application/json");
  const data = isJson ? await res.json().catch(() => ({})) : await res.text();

  if (!res.ok) {
    const error = new Error((data && data.message) || res.statusText);
    error.status = res.status;
    error.data = data;
    throw error;
  }

  return data;
}

export const api = {
  get: (path, options) => request(path, { method: "GET", ...(options || {}) }),
  post: (path, body, options) => request(path, { method: "POST", body, ...(options || {}) }),
};
