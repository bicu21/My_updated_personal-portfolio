import { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);


  const activeClass =
    "text-white font-semibold border-2 border-amber-400 rounded-md px-3 py-1";

  
  const defaultClass =
    "text-white border-2 border-transparent rounded-md px-3 py-1 hover:border-amber-400 transition-colors duration-300 hover:text-amber-500" ;

  return (
    <nav className="fixed top-0 left-0 w-full bg-black shadow-md shadow-amber-500 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 lg:px-8 h-16">
        <NavLink to="/" className="flex items-center" onClick={() => setMenuOpen(false)}>
          <img src={logo} alt="Logo" className="h-10 w-auto" />
          
        </NavLink>

        <div className="hidden sm:flex space-x-4">
          {[
            { path: "/", label: "Home", exact: true },
            { path: "/about", label: "About" },
            { path: "/projects", label: "Projects" },
            { path: "/skills", label: "Skills" },
            { path: "/services", label: "Services" },
            { path: "/certifications", label: "Certifications" },
          ].map(({ path, label, exact }) => (
            <NavLink
              key={path}
              to={path}
              end={exact}
              className={({ isActive }) => (isActive ? activeClass : defaultClass)}
            >
              {label}
            </NavLink>
          ))}
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="sm:hidden flex flex-col justify-center items-center space-y-1"
          aria-label="Toggle menu"
        >
          <span
            className={`block h-1 w-6 bg-white transition-transform duration-300 ${
              menuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block h-1 w-6 bg-white transition-opacity duration-300 ${
              menuOpen ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`block h-1 w-6 bg-white transition-transform duration-300 ${
              menuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      {menuOpen && (
        <div className="sm:hidden bg-black shadow-md">
          <nav className="flex flex-col space-y-4 p-4">
            {[
              { path: "/", label: "Home", exact: true },
              { path: "/about", label: "About" },
              { path: "/projects", label: "Projects" },
              { path: "/skills", label: "Skills" },
              { path: "/services", label: "Services" },
              { path: "/certifications", label: "Certifications" },
            ].map(({ path, label, exact }) => (
              <NavLink
                key={path}
                to={path}
                end={exact}
                className={({ isActive }) => (isActive ? activeClass : defaultClass)}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </nav>
  );
}
