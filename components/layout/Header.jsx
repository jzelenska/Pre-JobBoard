import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="header">
      <h2>JobBoard</h2>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/login">Login</Link>
      </nav>
    </header>
  );
};

export default Header;



// import React from "react";
// export default function Header({ title = "Dashboard" }) { return <h2>{title}</h2>; }




// import { Link } from "react-router-dom";
// import { useAuth } from "../components/AuthContext";
// import { useEffect } from "react";
// import HeaderLogo from '../components/HeaderLogo';

// export default function Header() {
//   const { user, logout, loadUser } = useAuth();

//   useEffect(() => {
//     loadUser();
//   }, []);

//   return (
//     <header>
//       <HeaderLogo/>
//       <nav>
//         <Link to="/" className='headerLink'>Home</Link>

//         {user ? (
//           <>
//             {user.role === "company" && (
//               <Link to="/company" className='headerLink'>
//                 Company Dashboard
//               </Link>
//             )}
//             {user.role === "student" && (
//               <Link to="/student" className='headerLink'>
//                 My Dashboard
//               </Link>
//             )}
//             <span>Hello, {user.username}</span>
//             <button className='button-lo'onClick={logout}>
//               Logout
//             </button>
//           </>
//         ) : (
//           <>
//             <Link to="/login" className='headerLink'>Login</Link>
//             <Link to="/register" className='headerLink'>Register</Link>
//           </>
//         )}
//       </nav>
//     </header>
//   );
// }


// import React from 'react';
// import HeaderLogo from './HeaderLogo';
// import HeaderLinks from './HeaderLinks';

// function Header() {
//   return (
//     <header>
//       <HeaderLogo />
//       <HeaderLinks />
//     </header>
//   );
// }

// export default Header;