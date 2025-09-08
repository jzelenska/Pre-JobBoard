import React from "react";
import { Outlet, Link } from "react-router-dom";
export default function AuthLayout() {
  return (
    <div className="container-auth">
      <h1>Welcome back</h1>
      <Outlet />
      <div className="space-y-auth">
        <Link to="/">← Back to jobs</Link>
      </div>
    </div>
  );
}
