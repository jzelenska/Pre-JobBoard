import React, { createContext, useContext, useState } from "react";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = (userData) => setUser(userData);
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// ✅ export the hook properly
export const useAuthContext = () => {
  return useContext(AuthContext);
};



// // src/context/AuthContext.jsx
// import React, { createContext, useState, useEffect } from "react";
// import { getProfile } from "../services/authService";

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [token, setToken] = useState(localStorage.getItem("token") || null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchUser = async () => {
//       if (token) {
//         try {
//           const profile = await getProfile(token);
//           setUser(profile);
//         } catch (err) {
//           console.error("Failed to load profile:", err);
//           setUser(null);
//           setToken(null);
//           localStorage.removeItem("token");
//         }
//       }
//       setLoading(false);
//     };
//     fetchUser();
//   }, [token]);

//   const login = (userData, jwtToken) => {
//     setUser(userData);
//     setToken(jwtToken);
//     localStorage.setItem("token", jwtToken);
//   };

//   const logout = () => {
//     setUser(null);
//     setToken(null);
//     localStorage.removeItem("token");
//   };

//   return (
//     <AuthContext.Provider value={{ user, token, login, logout, loading }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };




// src/context/AuthContext.jsx

// import React, { createContext, useContext, useState, useEffect } from "react";
// import authService from "../services/authService";

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     // auto-load user if token exists
//     const storedUser = localStorage.getItem("user");
//     if (storedUser) {
//       setUser(JSON.parse(storedUser));
//     }
//   }, []);

//   const login = async (credentials) => {
//     const res = await authService.login(credentials);
//     setUser(res.user);
//     localStorage.setItem("user", JSON.stringify(res.user));
//     localStorage.setItem("token", res.token);
//   };

//   const register = async (data) => {
//     const res = await authService.register(data);
//     setUser(res.user);
//     localStorage.setItem("user", JSON.stringify(res.user));
//     localStorage.setItem("token", res.token);
//   };

//   const logout = () => {
//     setUser(null);
//     localStorage.removeItem("user");
//     localStorage.removeItem("token");
//   };

//   // ✅ new method for updating profile
//   const updateUser = async (updatedFields) => {
//     const res = await authService.updateUser(updatedFields);
//     setUser(res.user);
//     localStorage.setItem("user", JSON.stringify(res.user));
//   };

//   return (
//     <AuthContext.Provider
//       value={{ user, login, register, logout, updateUser }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuthContext = () => useContext(AuthContext);



// ✅ AuthContext.js
// Provides global authentication state & helpers (login/logout).
// Fixes repeated code, ensures JWT cookie is sent with every fetch, and improves error handling.

// import React, { createContext, useState, useEffect } from "react";

// ❌ BUG/WEAKNESS: fetch calls elsewhere didn’t include credentials consistently.
// ✅ FIX: Centralize backend URL & default fetch options here.
// const API_URL = "http://localhost:5000";

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null); // stores logged-in user object
//   const [loading, setLoading] = useState(true);

 // Load user on app start (check session)
//   useEffect(() => {
//     const checkAuth = async () => {
//       try {
//         const res = await fetch(`${API_URL}/user/me`, {
//           method: "GET",
//           credentials: "include", // ✅ important: ensures JWT cookie is sent
//         });
//         if (res.ok) {
//           const data = await res.json();
//           setUser(data.user); // expects { user } from backend
//         } else {
//           setUser(null);
//         }
//       } catch (err) {
//         console.error("Auth check failed:", err);
//         setUser(null);
//       } finally {
//         setLoading(false);
//       }
//     };
//     checkAuth();
//   }, []);

  // Login function
//   const login = async (email, password) => {
//     try {
//       const res = await fetch(`${API_URL}/user/login`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         credentials: "include", // ✅ JWT cookie set by backend
//         body: JSON.stringify({ email, password }),
//       });
//       const data = await res.json();
//       if (res.ok) {
//         setUser(data.user); // expects { user } from backend
//         return { success: true };
//       } else {
//         return { success: false, message: data.message || "Login failed" };
//       }
//     } catch (err) {
//       console.error("Login error:", err);
//       return { success: false, message: "Server error" };
//     }
//   };

  // Logout function
//   const logout = async () => {
//     try {
//       await fetch(`${API_URL}/user/logout`, {
//         method: "POST",
//         credentials: "include",
//       });
//     } catch (err) {
//       console.error("Logout error:", err);
//     } finally {
//       setUser(null);
//     }
//   };

//   return (
//     <AuthContext.Provider value={{ user, loading, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

/* 
=======================================
📝 BUG/WEAKNESS MAPPING
---------------------------------------
1. ❌ Inconsistent `credentials: "include"` across fetch calls → 
   🔧 FIX: Centralized here to always pass JWT cookie.
   (Code Quality KPI: DRY principle)

2. ❌ No session persistence after refresh → 
   🔧 FIX: `useEffect` with `/user/me` check.
   (UX KPI: expected "stay logged in" behavior)

3. ❌ Weak error handling (silent fails) → 
   🔧 FIX: explicit error messages + safe fallbacks.
   (Efficiency & Testing KPI: easier to catch auth bugs)

4. ❌ Repeated fetch boilerplate across components → 
   🔧 FIX: encapsulated login/logout in context.
   (Code Quality KPI)

5. ❌ No clear documentation → 
   🔧 FIX: Added file header + inline mapping to KPIs.
   (Documentation KPI)
=======================================
*/



// import React, { createContext, useContext, useState } from "react";

// const AuthContext = createContext();

// export function AuthProvider({ children }) {
//   const [user, setUser] = useState(null);
//   const [token, setToken] = useState(null);

//   const login = (username, role, token) => {
//     const newUser = { username, role };
//     setUser(newUser);
//     setToken(token);

//     // Persist in localStorage
//     localStorage.setItem("user", JSON.stringify(newUser));
//     localStorage.setItem("token", token);
//   };

//   const logout = () => {
//     setUser(null);
//     setToken(null);
//     localStorage.removeItem("user");
//     localStorage.removeItem("token");
//   };

//   return (
//     <AuthContext.Provider value={{ user, token, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export const useAuth = () => useContext(AuthContext);