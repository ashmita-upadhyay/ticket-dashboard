import React from "react";
import logo from "../assets/logo111.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMagnifyingGlass,
  faCaretDown,
  faQuestion,
  faGift,
  faCircleUser,
  faBars,
} from "@fortawesome/free-solid-svg-icons";

function Navbar() {
  return (
    <nav className="w-full bg-blue-900 shadow">
      <div className="flex h-16 items-center px-4">

     
        <div className="flex items-center gap-2">
          <img src={logo} alt="Logo" className="h-8 w-8" />
          <span className="font-bold text-lg text-white">Helpdesk</span>
        </div>

      
        <div className="flex-1"></div>

        <div className="hidden lg:flex relative">
          <FontAwesomeIcon
            icon={faMagnifyingGlass}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-white"
          />
          <input
            placeholder="Search capacity"
            className="pl-10 pr-3 py-2 w-64 bg-blue-950 rounded border border-gray-300 outline-none "
          />
        </div>

     
        <div className="flex-1"></div>

    
        <ul className="hidden md:flex items-center gap-6 text-gray-600">

          <li>
            <button className="flex items-center gap-1 bg-blue-500 text-white px-3 py-1 rounded">
              Create
              <FontAwesomeIcon icon={faCaretDown} className="text-sm" />
            </button>
          </li>

          <li>
            <FontAwesomeIcon icon={faQuestion} />
          </li>

          <li>
            <FontAwesomeIcon icon={faGift} />
          </li>

          <li>
            <FontAwesomeIcon icon={faCircleUser} />
          </li>
        </ul>

        {/* MOBILE MENU */}
        <div className="md:hidden text-xl ml-3">
          <FontAwesomeIcon icon={faBars} />
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
