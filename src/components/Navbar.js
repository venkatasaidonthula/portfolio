import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

/*
  NavLink vs Link:
  - Both navigate between pages WITHOUT refreshing the browser
  - NavLink ALSO adds an "active" CSS class to whichever link
    matches the current page — useful for highlighting the current tab
*/

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        {/* ← Replace "YourName" with your actual name */}
        <span className="brand-text">Donthula Venkata Sai</span>
        <span className="brand-dot">.</span>
      </div>
      <div className="nav-links">
        {/* end prop: prevents "/" from matching ALL routes (it's a prefix of everything) */}
        <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          Home
        </NavLink>
        <NavLink to="/projects" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          Projects
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
