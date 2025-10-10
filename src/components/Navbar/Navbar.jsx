import { Link } from "react-router";
import logoImg from "../../../public/logo.png";
import {Github, Home, InspectIcon } from "lucide-react";
const Navbar = () => {
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <img className="w-30 md:w-30 lg:w-30" src={logoImg} alt="" />
        <Link className="text-xl mx-4 hover:underline text-[#632EE3FF
#9F62F2FF]" to='/'>HERO.IO</Link>
      </div>
      <div className="navbar-center lg:flex">
        <ul className="menu menu-horizontal px-1">
          <div className="flex items-center">
            <div>
              <Home className="hover:underline" size={20} color="black" />
            </div>
            <div>
              <li>
                <Link to="/">Home</Link>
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
                <Link className="hover:underline" to="/details">Installation</Link>
                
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
          <Link  to="https://github.com/nure88/simple_react_router_project" className="btn">
          Contribution
        </Link>
      </div>
      </div>
    </div>
  );
};

export default Navbar;
