import React from "react";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Header />
        <main className="app-main">
          <AppRoutes />
        </main>
        <Footer />
      </div>
   </BrowserRouter>
  );
}

export default App;




// // src/App.jsx
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "./components/layout/Navbar";
// import Footer from "./components/layout/Footer";
// import { AuthProvider } from "./context/AuthContext";
// import routes, { ROUTES } from "./routes";

// const App = () => {
//   return (
//     <AuthProvider>
//       <Router>
//         {/* Navbar always visible */}
//         <Navbar />

//         <main className="app-main">
//           <Routes>
//             {routes.map((route, idx) => (
//               <Route key={idx} path={route.path} element={route.element} />
//             ))}
//           </Routes>
//         </main>

//         {/* Footer always visible */}
//         <Footer />
//       </Router>
//     </AuthProvider>
//   );
// };

// export default App;





// import React from "react";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import routes from "./routes";

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         {routes.map((route, index) => (
//           <Route key={index} path={route.path} element={route.element} />
//         ))}
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;



// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { AuthProvider } from "./context/AuthContext";
// import { NotificationProvider } from "./context/NotificationContext";

// import MainLayout from "./components/layout/MainLayout";
// import AuthLayout from "./components/layout/AuthLayout";
// import ProtectedRoute from "./components/common/ProtectedRoute";

// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import Profile from "./pages/Profile";
// import StudentDashboard from "./pages/StudentDashboard";
// import CompanyDashboard from "./pages/CompanyDashboard";
// import MainJobs from "./pages/MainJobs";
// import NotFound from "./pages/NotFound";

// import { ROUTES } from "./routes";

// export default function App() {
//   return (
//     <AuthProvider>
//       <NotificationProvider>
//         <Router>
//           <Routes>
//             {/* Public Auth Pages */}
//             <Route element={<AuthLayout />}>
//               <Route path={ROUTES.LOGIN} element={<Login />} />
//               <Route path={ROUTES.REGISTER} element={<Register />} />
//             </Route>

//             {/* Main Layout (Navbar, Footer, etc.) */}
//             <Route element={<MainLayout />}>
//               <Route path={ROUTES.JOBS} element={<MainJobs />} />
//               <Route
//                 path={ROUTES.PROFILE}
//                 element={
//                   <ProtectedRoute>
//                     <Profile />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path={ROUTES.DASHBOARD_STUDENT}
//                 element={
//                   <ProtectedRoute>
//                     <StudentDashboard />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path={ROUTES.DASHBOARD_COMPANY}
//                 element={
//                   <ProtectedRoute>
//                     <CompanyDashboard />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route path={ROUTES.NOT_FOUND} element={<NotFound />} />
//             </Route>
//           </Routes>
//         </Router>
//       </NotificationProvider>
//     </AuthProvider>
//   );
// }



// --- src/App.jsx
// import React from "react";
// import { Routes, Route } from "react-router-dom";
// import MainLayout from "./components/layout/MainLayout";
// import AuthLayout from "./components/layout/AuthLayout";
// import ProtectedRoute from "./components/common/ProtectedRoute";

// // pages
// import MainJobs from "./pages/MainJobs";
// import StudentDashboard from "./pages/StudentDashboard";
// import CompanyDashboard from "./pages/CompanyDashboard";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import Profile from "./pages/Profile";
// import Favorites from "./pages/Favorites";
// import Applications from "./pages/Applications";
// import Settings from "./pages/Settings";
// import NotFound from "./pages/NotFound";

// function App() {
//   return (
//     <Routes>
//       {/* Public routes */}
//       <Route element={<AuthLayout />}>
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />
//       </Route>

//       {/* Protected routes with main layout */}
//       <Route element={<MainLayout />}>
//         <Route path="/" element={<MainJobs />} />

//         <Route
//           path="/student-dashboard"
//           element={
//             <ProtectedRoute allowedRoles={["student"]}>
//               <StudentDashboard />
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/company-dashboard"
//           element={
//             <ProtectedRoute allowedRoles={["recruiter"]}>
//               <CompanyDashboard />
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/profile"
//           element={
//             <ProtectedRoute allowedRoles={["student", "recruiter"]}>
//               <Profile />
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/favorites"
//           element={
//             <ProtectedRoute allowedRoles={["student"]}>
//               <Favorites />
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/applications"
//           element={
//             <ProtectedRoute allowedRoles={["student"]}>
//               <Applications />
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/settings"
//           element={
//             <ProtectedRoute allowedRoles={["student", "recruiter"]}>
//               <Settings />
//             </ProtectedRoute>
//           }
//         />
//       </Route>

//       {/* Catch-all */}
//       <Route path="*" element={<NotFound />} />
//     </Routes>
//   );
// }

// export default App;



// File: /src/App.jsx
// import React from "react";
// import { Routes, Route } from "react-router-dom";
// import { useAuthProvider } from "./context/AuthContext";
// import { routes } from "./routes";
// import MainLayout from "./components/layout/MainLayout";

// const App = () => {
//   return (
//     <useAuthProvider>
//         <MainLayout>
//           <Routes>
//             {routes.map(({ path, element }) => (
//               <Route key={path} path={path} element={element} />
//             ))}
//           </Routes>
//         </MainLayout>
//     </useAuthProvider>
//   );
// };

// export default App;





// import React from "react";
// import { useRoutes } from "react-router-dom";
// import routes from "./routes";
// import { AuthProvider } from "./context/AuthContext";
// import { NotificationProvider } from "./context/NotificationContext";
// import "./App.css";

// export default function App() {
// const element = useRoutes(routes);
//   return (
//     <AuthProvider>
//       <NotificationProvider>{element}</NotificationProvider>
//     </AuthProvider>
//   );
// }




// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { AuthProvider } from "./components/AuthContext";
// import Header from "./components/Header";
// import Footer from "./components/Footer";
// import Home from "./pages/Home";
// import JobDetails from "./pages/JobDetails";
// import Login from "./pages/Login";
// import Register from "./pages/Registration";
// import CompanyDashboard from "./pages/Company";
// import StudentDashboard from "./pages/Student";

// import "./App.css";

// function App() {
//   return (
//     <AuthProvider>
//       <Router>
//         <div className="app-wrapper">
//           <Header />
//           <main className="main-content">
//             <Routes>
//               <Route path="/" element={<Home />} />
//               <Route path="/jobs/:id" element={<JobDetails />} />
//               <Route path="/login" element={<Login />} />
//               <Route path="/registration" element={<Register />} />
//               <Route path="/company-dashboard" element={<CompanyDashboard />} />
//               <Route path="/student-dashboard" element={<StudentDashboard />} />
//             </Routes>
//           </main>
//           <Footer />
//         </div>
//       </Router>
//     </AuthProvider>
//   );
// }

// export default App;

// import './App.css';
// import Header from './components/Header';
// import Home from './pages/Home';
// import Footer from './components/Footer'; 

// function App() {
//   return (
//     <div className="App"> 
//       <Header />
//       <Home />
//       <Footer />
//     </div>
//   );
// }

// export default App;
