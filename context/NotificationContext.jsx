// src/context/NotificationContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);

  // 🔹 Dummy polling: simulate new notifications every 10s
  useEffect(() => {
    const interval = setInterval(() => {
      const newNotification = {
        id: Date.now(),
        message: `New job posted at ${new Date().toLocaleTimeString()}`,
        read: false,
      };
      setNotifications((prev) => [newNotification, ...prev]);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const markAsRead = (id) =>
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );

  return (
    <NotificationContext.Provider value={{ notifications, markAsRead }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => useContext(NotificationContext);



// import React, { createContext, useCallback, useContext, useState } from "react";

// const NotificationContext = createContext(null);

// export function NotificationProvider({ children }) {
// const [messages, setMessages] = useState([]); // {id,type,text}

// const push = useCallback((type, text) => {
// const id = Date.now();
// console.log("Toast:", type, text);
// setMessages((m) => [...m, { id, type, text }]);
// setTimeout(() => dismiss(id), 3500);
// // eslint-disable-next-line react-hooks/exhaustive-deps
// }, []);

// const dismiss = useCallback((id) => setMessages((m) => m.filter((x) => x.id !== id)), []);

// return (
// <NotificationContext.Provider value={{ push, dismiss }}>
// {children}
// <div style={{ position: "fixed", top: 12, right: 12, display: "grid", gap: 8, zIndex:9999 }}>
// {messages.map((m) => (
// <div key={m.id} className="card"><b className="badge">{m.type}</b> {m.text}</div>
// ))}
// </div>
// </NotificationContext.Provider>
// );
// }

// export function useNotifications() { return useContext(NotificationContext); }
