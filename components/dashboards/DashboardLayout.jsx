import React from "react";
export default function DashboardLayout({ children }) { 
  return <div className="stack">{children}</div>; 
}


// import React from "react";
// import { Link } from "react-router-dom";

// const DashboardLayout = ({ title, children }) => {
//   return (
//     <div className="dashboard-layout container-fluid p-0">
//       {/* Top Bar */}
//       <header className="d-flex justify-content-between align-items-center px-4 py-3 border-bottom bg-light">
//         <h2 className="m-0">{title}</h2>
//         <nav>
//           <Link to="/" className="btn btn-outline-primary btn-sm me-2">
//             Jobs
//           </Link>
//           <Link to="/login" className="btn btn-outline-danger btn-sm">
//             Logout
//           </Link>
//         </nav>
//       </header>

//       {/* Content Area */}
//       <main className="p-4">
//         <div className="row g-4">{children}</div>
//       </main>
//     </div>
//   );
// };

// export default DashboardLayout;
