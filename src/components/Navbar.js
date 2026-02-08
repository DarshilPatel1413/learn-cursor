import React from 'react';
import { NavLink } from 'react-router-dom';

function Navbar() {
  const navLinkClass = ({ isActive }) =>
    `px-4 py-2 rounded-md text-sm font-medium transition-colors ${
      isActive ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-200'
    }`;

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2 sm:gap-4">
            <NavLink to="/" className="text-lg font-semibold text-gray-800">
              App
            </NavLink>
            <div className="flex flex-wrap items-center gap-1 sm:gap-2">
              <NavLink to="/" end className={navLinkClass}>
                Home
              </NavLink>
              <NavLink to="/about" className={navLinkClass}>
                About
              </NavLink>
              <NavLink to="/contact" className={navLinkClass}>
                Contact
              </NavLink>
              <NavLink to="/product" className={navLinkClass}>
                Product
              </NavLink>
            </div>
          </div>
          <NavLink to="/login" className={navLinkClass}>
            Login
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
