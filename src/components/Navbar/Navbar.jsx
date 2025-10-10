import { NavLink, Link } from "react-router";
import logoImg from "../../../public/logo.png";
import { Github, Home, Download, AppWindow } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="bg-white/70 backdrop-blur-md shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between py-3 px-4 md:px-8">
     
        <div className="flex items-center gap-3">
          <img
            src={logoImg}
            alt="Hero.IO Logo"
            className="w-10 h-10 object-contain"
          />
          <Link
            to="/"
            className="font-extrabold text-transparent text-2xl bg-clip-text bg-gradient-to-r from-[#632EE3] to-[#9F62F2]"
          >
            HERO.IO
          </Link>
        </div>

       
        <ul className="hidden md:flex items-center gap-8 font-medium">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `flex items-center gap-2 transition duration-300 ${
                  isActive
                    ? "text-[#632EE3] underline font-semibold" // Active হলে underline + রঙ
                    : "text-gray-600 hover:text-[#632EE3]"
                }`
              }
            >
              <Home size={18} />
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/apps"
              className={({ isActive }) =>
                `flex items-center gap-2 transition duration-300 ${
                  isActive
                    ? "text-[#632EE3] underline font-semibold"
                    : "text-gray-600 hover:text-[#632EE3]"
                }`
              }
            >
              <AppWindow size={18} />
              Apps
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/details"
              className={({ isActive }) =>
                `flex items-center gap-2 transition duration-300 ${
                  isActive
                    ? "text-[#632EE3] underline font-semibold"
                    : "text-gray-600 hover:text-[#632EE3]"
                }`
              }
            >
              <Download size={18} />
              Installation
            </NavLink>
          </li>
        </ul>

       
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/nure88/simple_react_router_project"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-full hover:bg-gray-100 transition duration-300"
          >
            <Github size={20} className="text-gray-700" />
            <span className="font-medium hidden sm:inline">Contribute</span>
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
