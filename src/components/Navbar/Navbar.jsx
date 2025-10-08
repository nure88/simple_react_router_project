import React from "react";
import { Link } from "react-router";
import logoImg from "../../../public/logo.png";
import {Github, Home, InspectIcon } from "lucide-react";
const Navbar = () => {
  return (
    <div className="navbar bg-base-100 shadow-sm ">
      <div className="navbar-start">
        <img className="w-30 md:w-30 lg:w-30" src={logoImg} alt="" />
        <Link className="text-xl mx-4" to='/'>HERO.IO</Link>
      </div>
      <div className="navbar-center lg:flex">
        <ul className="menu menu-horizontal px-1">
          <div className="flex items-center gap-2 mr-4">
            <div>
              <Home className="hover:underline" size={20} color="white" />
            </div>
            <div>
              <li>
                <Link to="">Home</Link>
              </li>
            </div>
          </div>
          <div className="flex items-center">
            <li className="mr-4 flex items-center">
            <Link to="/apps">App</Link>
          </li>
          </div>
          <div className="flex items-center gap-2">
            <div>
              <InspectIcon size={20} color="white" />
            </div>
            <div>
              <li>
                <Link className="hover:underline" to="">Installation</Link>
                
              </li>
            </div>
          </div>
        </ul>
      </div>
      <div className="flex items-center gap-2 navbar-end">
       <div className="bg-gray-300 rounded-full p-1">
        <Github size={20} color="blue"/>
       </div>
      <div>
          <Link  to="https://github.com/nure88/b12a06greenearth" className="btn">
          Contribution
        </Link>
      </div>
      </div>
    </div>
  );
};

export default Navbar;
