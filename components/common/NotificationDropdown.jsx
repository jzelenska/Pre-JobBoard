// src/components/common/NotificationDropdown.jsx
import React, { useState } from "react";
import { useNotifications } from "../../context/NotificationContext";

const NotificationDropdown = () => {
  const { notifications, markAsRead } = useNotifications();
  const [open, setOpen] = useState(false);

  return (
    <div className="notification-dropdown">
      <button onClick={() => setOpen(!open)} className="notification-btn">
        🔔 {notifications.filter((n) => !n.read).length}
      </button>
      {open && (
        <div className="notification-list">
          {notifications.length === 0 ? (
            <p>No notifications</p>
          ) : (
            notifications.map((n) => (
              <div
                key={n.id}
                className={`notification-item ${n.read ? "read" : ""}`}
                onClick={() => markAsRead(n.id)}
              >
                {n.message}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default NotificationDropdown;



// import React, { useState } from "react";
// import { useNotifications } from "../../context/NotificationContext";

// export default function NotificationDropdown() {
// const { push } = useNotifications();
// const [open, setOpen] = useState(false);

//   return (
//     <div style={{ position: "relative" }}>
//       <button className="btn" onClick={() => setOpen((o) => !o)}>Notifications</button>
//       {open && (
//         <div className="card" style={{ position: "absolute", right: 0, top: "110%", minWidth: 260 }}>
//           <div className="muted">No new notifications</div>
//           <button className="btn" onClick={() => push("info", "Demo toast")}>Push demo toast</button>
//         </div>
//       )}
//     </div>
//   );
// }

