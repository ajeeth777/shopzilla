import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user_v1")) || null;
    } catch {
      return null;
    }
  });

  function login({ email }) {
    const u = { email, name: email.split("@")[0] };
    setUser(u);
    localStorage.setItem("user_v1", JSON.stringify(u));
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("user_v1");
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
