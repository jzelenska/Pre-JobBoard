import React from "react";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const cls = ({ isActive }) => `sidebar-link${isActive ? " active" : ""}`;
  return (
    <nav className="stack">
      <NavLink className={cls} to="/">Home</NavLink>
      <NavLink className={cls} to="/jobs">Jobs</NavLink>
      <NavLink className={cls} to="/favorites">Favorites</NavLink>
      <NavLink className={cls} to="/applications">Applications</NavLink>
      <NavLink className={cls} to="/profile">Profile</NavLink>
      <NavLink className={cls} to="/settings">Settings</NavLink>
    </nav>
  );
}