const request = async (path, options = {}) => {
  const res = await fetch(`/api${path}`, {
    credentials: "include",
    ...options,
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
};
export const api = {
  me: () => request("/auth/me"),
  register: (body) =>
    request("/auth/register", { method: "POST", body: JSON.stringify(body) }),
  login: (body) =>
    request("/auth/login", { method: "POST", body: JSON.stringify(body) }),
  logout: () => request("/auth/logout", { method: "POST" }),
  list: () => request("/vault"),
  create: (body) =>
    request("/vault", { method: "POST", body: JSON.stringify(body) }),
  update: (id, body) =>
    request(`/vault/${id}`, { method: "PUT", body: JSON.stringify(body) }),
  remove: (id) => request(`/vault/${id}`, { method: "DELETE" }),
};
