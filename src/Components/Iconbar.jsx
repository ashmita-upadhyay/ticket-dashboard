import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faHouse,
  faLightbulb,
  faTicket,
  faShuffle,
  faGrip,
  faLayerGroup,
  faDiagramProject,
  faRobot,
  faDatabase,
  faRotate,
  faChartColumn,
  faGear,
} from "@fortawesome/free-solid-svg-icons";


function Iconbar(){
    return (
       <div className="h-screen w-14 bg-blue-900 hidden md:block" >
        <ul className="flex flex-col items-center gap-6 py-4 text-white text-lg">
            <li className="p-2 rounded-lg hover:bg-blue-700 transition" ><FontAwesomeIcon icon={faHouse} /> </li>
            <li className="p-2 rounded-lg hover:bg-blue-700 transition" ><FontAwesomeIcon icon={faLightbulb} /></li>
           <li className="p-2 rounded-lg hover:bg-blue-700 transition" ><FontAwesomeIcon icon={faTicket} /></li>        
            <li className="p-2 rounded-lg hover:bg-blue-700 transition" ><FontAwesomeIcon icon={faShuffle} /></li>   
            <li className="p-2 rounded-lg hover:bg-blue-700 transition" ><FontAwesomeIcon icon={ faGrip} /></li> 
            <li className="p-2 rounded-lg hover:bg-blue-700 transition" ><FontAwesomeIcon icon={faLayerGroup} /></li>        
            <li className="p-2 rounded-lg hover:bg-blue-700 transition" ><FontAwesomeIcon icon={faDiagramProject} /></li>   
            <li className="p-2 rounded-lg hover:bg-blue-700 transition" ><FontAwesomeIcon icon={faRobot} /></li>
            <li className="p-2 rounded-lg hover:bg-blue-700 transition" ><FontAwesomeIcon icon={faDatabase} /></li>  
            <li className="p-2 rounded-lg hover:bg-blue-700 transition" ><FontAwesomeIcon icon={faRotate} /></li>  
            <li className="p-2 rounded-lg hover:bg-blue-700 transition" ><FontAwesomeIcon icon={faChartColumn} /></li>  
            <li className="p-2 rounded-lg hover:bg-blue-700 transition" ><FontAwesomeIcon icon={faGear} /></li>    


        </ul>



       </div>
    )



}

export default Iconbar;