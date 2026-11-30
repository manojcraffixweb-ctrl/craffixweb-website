import React, { createContext, useState, useEffect } from "react";
import { DEMO_ACCOUNTS } from "./authConstants";

const AuthContext = createContext(null);

const STORAGE_KEY = "craffix_auth_user";

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(currentUser));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Storage error safeguard
    }
  }, [currentUser]);

  const login = (email, password, role = "student") => {
    const normalizedEmail = (email || "").trim().toLowerCase();

    // Check predefined demo accounts
    if (normalizedEmail.includes("admin")) {
      const user = { ...DEMO_ACCOUNTS.admin, email: normalizedEmail };
      setCurrentUser(user);
      return { success: true, user };
    }

    if (normalizedEmail.includes("intern")) {
      const user = { ...DEMO_ACCOUNTS.intern, email: normalizedEmail };
      setCurrentUser(user);
      return { success: true, user };
    }

    // Default or student account
    const matchedRole = role || (normalizedEmail.includes("intern") ? "intern" : "student");
    const namePart = normalizedEmail.split("@")[0] || "User";
    const displayName = namePart.charAt(0).toUpperCase() + namePart.slice(1);

    const user = {
      id: matchedRole === "intern" ? `INT-2026-${Math.floor(100 + Math.random() * 900)}` : `STU-2026-${Math.floor(100 + Math.random() * 900)}`,
      name: displayName,
      email: normalizedEmail,
      role: matchedRole,
      title: matchedRole === "intern" ? "Engineering Intern" : "Student Participant",
      avatar: displayName.slice(0, 2).toUpperCase(),
    };

    setCurrentUser(user);
    return { success: true, user };
  };

  const loginAs = (roleKey) => {
    if (DEMO_ACCOUNTS[roleKey]) {
      const user = { ...DEMO_ACCOUNTS[roleKey] };
      setCurrentUser(user);
      return { success: true, user };
    }
    return { success: false, error: "Role not recognized" };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const value = {
    currentUser,
    isAuthenticated: !!currentUser,
    userRole: currentUser?.role || null,
    login,
    loginAs,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthContext;
