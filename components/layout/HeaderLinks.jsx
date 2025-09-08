import React from "react";
import { NavLink } from "react-router-dom";
export default function HeaderLinks(){
    const cls = ({ isActive }) => ({ padding: "6px 8px", borderRadius: 8, background: isActive ? "#eef5ff" : "transparent" });
    return (
        <nav className="row">
            <NavLink to="/jobs" style={cls}>Jobs</NavLink>
            <NavLink to="/dashboard/student" style={cls}>Student</NavLink>
            <NavLink to="/dashboard/company" style={cls}>Company</NavLink>
        </nav>
    );
}


// import React from 'react';

// export default function HeaderLinks() {
//     return (   
//         <div>
//             <a href='#'>Home</a>
//             <a href='#'>Jobs</a>
//             <a href='#'>About us</a>
//             <a href='/Pages/Login'>Login/SignIn</a>
//      </div>
//     )
// };  