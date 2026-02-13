
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { faHeadset } from '@fortawesome/free-solid-svg-icons';
import { faThLarge } from '@fortawesome/free-solid-svg-icons';



function TicketsideBar(){
    return(

        <div>
       <div className="w-64 h-screen bg-gray-100 border-r flex flex-col ">

        <div className="flex pt-5 text-sm rounded-xl m-2 px-3  bg-gray-300   mt-4"><FontAwesomeIcon icon={faChevronDown} />

          <h3 className="text-xs text-gray-500 font-semibold tracking-wide px-4 pb-2" >
  TICKET VIEWS
</h3>
</div>

            <ul className="space-y px-2">
            <li className="p-2  text-sm hover:bg-blue-500 rounded-xl hover:text-white transition">My Tickets</li>
            <li className="p-2 text-sm hover:bg-blue-500 rounded-xl hover:text-white transition" >Past Due</li>
            <li className="p-2 text-sm hover:bg-blue-500 rounded-xl hover:text-white transition" >High Priority</li>
            <li className="p-2 text-sm hover:bg-blue-500 rounded-xl hover:text-white transition" >Unassingned</li>
            <li className="p-2 text-sm hover:bg-blue-500 rounded-xl hover:text-white transition" >All Tickets</li>
            </ul>

            <li className="pl-2 p-1 text-gray-600 hover:bg-blue-500 rounded-xl hover:text-white transition "> <FontAwesomeIcon icon={faHeadset} /> live Chats
 </li>
               <li className="pl-2 p-1 text-gray-600 hover:bg-blue-500 rounded-xl hover:text-white transition" ><FontAwesomeIcon icon={faThLarge} />BOARDS </li>
          
        </div>
        </div>
    )



}

export default TicketsideBar;