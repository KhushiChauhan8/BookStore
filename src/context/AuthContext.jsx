import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem("frontend_user");
    if (raw) {
      const parsed = JSON.parse(raw);
      setUser(parsed);
    }
    const logged = localStorage.getItem("frontend_logged_in");
    if (logged === "1") setIsAuthenticated(true);
  }, []);
  const signup = (form) => {
    const userToSave = {
      firstName: form.firstName || "",
      lastName: form.lastName || "",
      contact: form.contact || "",
      email: form.email || "",
      username: form.username || form.email || "",
      password: form.password || "",
    };
    localStorage.setItem("frontend_user", JSON.stringify(userToSave));
    setUser(userToSave);
    localStorage.setItem("frontend_logged_in", "1");
    setIsAuthenticated(true);
  };
  const signin = (identifier, password) => {
    const raw = localStorage.getItem("frontend_user");
    if (!raw) return { ok: false, message: "No user registered. Please signup." };
    const saved = JSON.parse(raw);
    const idMatches =
      (saved.username && saved.username === identifier) ||
      (saved.email && saved.email === identifier);

    if (!idMatches) return { ok: false, message: "User not found." };
    if (saved.password !== password) return { ok: false, message: "Invalid password." };
    setUser({ ...saved, password: undefined });
    localStorage.setItem("frontend_logged_in", "1");
    setIsAuthenticated(true);
    return { ok: true };
  };

  const signout = () => {
    localStorage.removeItem("frontend_logged_in");
    setIsAuthenticated(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, signup, signin, signout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
