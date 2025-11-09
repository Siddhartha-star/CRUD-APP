import { jwtDecode } from "jwt-decode";

export const setToken = (token) => localStorage.setItem("token", token);
export const removeToken = () => localStorage.removeItem("token");
export const getToken = () =>
  typeof window !== "undefined" ? localStorage.getItem("token") : null;

export const isAuthenticated = () => {
  const token = getToken();
  if (!token) return false;
  try {
    const { exp } = jwtDecode(token); // ✅ updated method name
    return Date.now() < exp * 1000;
  } catch {
    return false;
  }
};
