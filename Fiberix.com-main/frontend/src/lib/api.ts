const API = import.meta.env.VITE_API_BASE || "http://localhost:8000/api/v1";

async function req(path: string, options: RequestInit = {}) {
  const res = await fetch(`${API}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    credentials: "include",
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.error || `HTTP ${res.status}`);
  return data;
}

export const AuthAPI = {
  register(payload: { firstName?: string; first_name?: string; lastName?: string; last_name?: string; email: string; username: string; password: string }) {
    return req(`/auth/register`, { method: "POST", body: JSON.stringify(payload) });
  },
  login(payload: { email?: string; username?: string; password: string }) {
    return req(`/auth/login`, { method: "POST", body: JSON.stringify(payload) });
  },
};
export default AuthAPI;

// Test function to verify API connection
export const testAPI = () => req("/"); 