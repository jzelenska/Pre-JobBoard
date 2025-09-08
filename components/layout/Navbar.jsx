// src/components/layout/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";
import NotificationDropdown from "../common/NotificationDropdown";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2 className="logo">JobBoard</h2>
      <div className="nav-links">
        <Link to="/">Jobs</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/login">Login</Link>
      </div>
      <NotificationDropdown />
    </nav>
  );
};

export default Navbar;



// // src/components/layout/Navbar.jsx
// import { Link } from "react-router-dom";
// import { useState } from "react";

// const Navbar = () => {
//   // 🔹 DUMMY ROLE SWITCHER (remove when real auth is connected)
//   const [role, setRole] = useState("student");

//   const toggleRole = () => {
//     setRole((prev) => (prev === "student" ? "company" : "student"));
//   };

//   return (
//     <nav className="navbar">
//       {/* LEFT: NAV LINKS */}
//       <div className="navbar-links">
//         <Link to="/">Home</Link> |{" "}
//         {role === "student" ? (
//           <Link to="/StudentDashboard">Student Dashboard</Link>
//         ) : (
//           <Link to="/CompanyDashboard">Company Dashboard</Link>
//         )}{" "}
//         | <Link to="/login">Login</Link> | <Link to="/register">Register</Link>
//       </div>

//       {/* RIGHT: ROLE INDICATOR + SWITCH */}
//       <div className="navbar-role">
//         <span className={`role-badge ${role}`}>
//           Current Role: {role.charAt(0).toUpperCase() + role.slice(1)}
//         </span>
//         <button onClick={toggleRole} className="role-switch-btn">
//           Switch to {role === "student" ? "Company" : "Student"}
//         </button>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;



// File: /src/components/layout/Navbar.jsx
// import React from "react";
// import { Link } from "react-router-dom";
// import { useAuthContext } from "../../hooks/useAuthContext";

// const Navbar = () => {
//   const { user, logout } = useAuthContext();

//   return (
//     <nav className="navbar">
//       <Link to="/">Home</Link>
//       {user ? (
//         <>
//           <Link to="/profile">Profile</Link>
//           {user.role === "student" && <Link to="/dashboard/student">Student Dashboard</Link>}
//           {user.role === "recruiter" && <Link to="/dashboard/company">Company Dashboard</Link>}
//           <button onClick={logout}>Logout</button>
//         </>
//       ) : (
//         <>
//           <Link to="/login">Login</Link>
//           <Link to="/register">Register</Link>
//         </>
//       )}
//     </nav>
//   );
// };

// export default Navbar;




// Reference: /src/context/AuthContext.jsx
// Uses: /src/hooks/useAuthContext.js

// import React from "react";
// import { Link } from "react-router-dom";
// import { useAuthContext } from "../../hooks/useAuthContext";
// import PrimaryButton from "../common/buttons/PrimaryButton";
// import SecondaryButton from "../common/buttons/SecondaryButton";

// const Navbar = () => {
//   const { user, logout } = useAuthContext();

//   return (
//     <nav className="navbar">
//       <div className="navbar-left">
//         <Link to="/" className="navbar-logo">
//           JobBoard
//         </Link>
//       </div>

//       <div className="navbar-center">
//         <Link to="/jobs">Jobs</Link>
//         {user?.role === "student" && <Link to="/applications">My Applications</Link>}
//         {user?.role === "company" && <Link to="/dashboard">Company Dashboard</Link>}
//       </div>

//       <div className="navbar-right">
//         {!user ? (
//           <>
//             <SecondaryButton as={Link} to="/login">
//               Login
//             </SecondaryButton>
//             <PrimaryButton as={Link} to="/register">
//               Register
//             </PrimaryButton>
//           </>
//         ) : (
//           <>
//             <span className="navbar-user">Hi, {user.name}</span>
//             <PrimaryButton onClick={logout}>Logout</PrimaryButton>
//           </>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default Navbar;



// import React from "react";
// import NotificationDropdown from "../common/NotificationDropdown";
// import HeaderLinks from "./HeaderLinks";
// import HeaderLogo from "./HeaderLogo";

// export default function Navbar() {
//   return (
//     <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
//       <div className="row" style={{ alignItems: "center" }}>
//         <HeaderLogo />
//         <HeaderLinks />
//       </div>
//       <NotificationDropdown />
//     </div>
//   );
// }