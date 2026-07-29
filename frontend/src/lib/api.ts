import axios from "axios";
import { clearStoredToken, getStoredToken, setStoredToken } from "./tokenStorage";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api",
  headers: {
    Accept: "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = getStoredToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      clearStoredToken();
    }

    return Promise.reject(error);
  },
);

export const authApi = {
  register: (payload: { name: string; email: string; password: string; password_confirmation: string }) =>
    api.post("/auth/register", payload),
  login: (payload: { email: string; password: string }) => api.post("/auth/login", payload),
  logout: () => api.post("/auth/logout"),
  me: () => api.get("/auth/me"),
};

export function setAuthToken(token: string) {
  setStoredToken(token);
}

export function clearAuthToken() {
  clearStoredToken();
}

export default api;
