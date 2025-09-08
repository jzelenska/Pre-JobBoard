// File: /src/components/common/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuthContext } from "../../hooks/useAuthContext";

/**
 * Wraps protected pages. Redirects to /login if not authenticated.
 * Supports role-based access via allowedRoles prop.
 */
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuthContext();

  if (loading) return <div>Loading...</div>;

  if (!user) return <Navigate to="/login" replace />;

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // e.g., recruiter trying to access student dashboard
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;




// Reference: /src/context/AuthContext.jsx
// Uses: /src/hooks/useAuthContext.js

// import React from "react";
// import { Navigate } from "react-router-dom";
// import { useAuthContext } from "../../hooks/useAuthContext";

// /**
//  * Wrapper to protect private routes.
//  * Usage:
//  *   <ProtectedRoute>
//  *     <StudentDashboard />
//  *   </ProtectedRoute>
//  */
// const ProtectedRoute = ({ children, requiredRole }) => {
//   const { user, loading } = useAuthContext();

//   if (loading) {
//     return <div>Loading...</div>; // optionally use <LoadingSpinner />
//   }

//   if (!user) {
//     return <Navigate to="/login" replace />;
//   }

//   if (requiredRole && user.role !== requiredRole) {
//     return <Navigate to="/" replace />;
//   }

//   return children;
// };

// export default ProtectedRoute;



// import React from "react";
// import { Navigate, Outlet, useLocation } from "react-router-dom";
// import { useAuthContext } from "../../context/AuthContext";

// export default function ProtectedRoute() {
// const { user } = useAuthContext();
// const location = useLocation();
// if (!user) return <Navigate to="/auth" state={{ from: location }} replace />;
// return <Outlet />;
// }