import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Sidebar from "./Sidebar";

export default function MainLayout() {
  return (
    <div>
      <header>
        <div className="container">
          <Navbar />
        </div>
      </header>
      <div className="container-main" style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: 16, paddingTop: 16 }}>
        <aside><Sidebar /></aside>
        <main>
          <Outlet />
        </main>
      </div>
      <footer>
        <div className="container"><Footer /></div>
      </footer>
    </div>
  );
}


// import React from "react";
// import { Outlet, NavLink } from "react-router-dom";
// import Navbar from "./Navbar";
// import Footer from "./Footer";
// import Sidebar from "./Sidebar";

// export default function MainLayout() {
//   return (
//     <div>
//       <header><div className="container"><Navbar /></div></header>
//       <div className="container" style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: 16, paddingTop: 16 }}>
//         <aside><Sidebar /></aside>
//         <main>
//           <div className="row" style={{ marginBottom: 12 }}>
//             <NavLink to="/">Home</NavLink>
//             <NavLink to="/student">Student</NavLink>
//             <NavLink to="/company">Company</NavLink>
//           </div>
//           <Outlet />
//         </main>
//       </div>
//       <footer><div className="container"><Footer /></div></footer>
//     </div>
//   );
//   }