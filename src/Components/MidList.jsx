import React from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { faSliders } from "@fortawesome/free-solid-svg-icons";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";





function MidList({ hideViews, setHideViews }) {
  return (
    <div className="flex flex-col w-72 bg-white">

      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-2">
          <FontAwesomeIcon
            icon={faBars}
            onClick={() => setHideViews(!hideViews)}
            className="cursor-pointer"
          />
          <h3 className="text-sm font-semibold">My Tickets</h3>
          <FontAwesomeIcon icon={faChevronDown} />
        </div>

        <FontAwesomeIcon icon={faSliders} />
      </div>
      <div className="border-b border-gray-200"></div>

      <div className="flex items-center gap-2 px-3 py-2 m-2 border rounded-md bg-gray-50">
        <FontAwesomeIcon
          icon={faMagnifyingGlass}
          className="text-gray-500 text-sm"
        />
        <input
          type="text"
          placeholder="Search"
          className="w-full bg-transparent outline-none text-sm"
        />
      </div>

      <div className="border-b border-gray-200"></div>

      <div className="p-3 hover:bg-gray-50 cursor-pointer">

        <div className="flex justify-between items-start">
          <h4 className="text-sm font-semibold text-gray-800">
            Soluta quam velit
          </h4>

          <span className="text-xs text-gray-500">
            Jun 2
          </span>
        </div>

        <div className="flex items-center mt-2">
          <input type="checkbox" />

          <span className="ml-2 text-xs text-gray-500">
            APPS-216
          </span>

          <span className="ml-2 px-2 py-0.5 bg-blue-100 text-blue-600 rounded-full text-xs">
            To Do
          </span>

          <div className="flex items-center gap-1 ml-auto">
            <div className="w-4 h-4 rounded-full bg-green-400"></div>
            <div className="w-4 h-4 rounded-full bg-red-400"></div>
          </div>
        </div>

      </div>

      <div className="border-b border-gray-200"></div>

    </div>
  );
}

export default MidList;
