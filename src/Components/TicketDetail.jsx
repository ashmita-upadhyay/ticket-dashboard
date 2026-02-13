
import Raect from "react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faEye, faEllipsisH } from "@fortawesome/free-solid-svg-icons";


function TicketDetail() {


    return (

      
         <div className="w-full h-screen flex flex-col bg-gray-100 p-4 md:p-6">


      <div className="mb-4">
        <h2 className="text-lg font-semibold">
          Laudantium neque veritatis
        </h2>

        <div className="flex justify-between items-center text-xs text-gray-600 mt-1">
          <span>OPS-102 | Created 11/2/2026</span>

          <div className="flex items-center gap-4 text-sm">
            <span><FontAwesomeIcon icon={faEnvelope} /></span>
            <span><FontAwesomeIcon icon={faEye} /></span>
            <span><FontAwesomeIcon icon={faEllipsisH} /></span>
            <div className="w-7 h-7 bg-red-200 rounded-full"></div>
          </div>
        </div>
      </div>

    
      <div className="flex-1 bg-white rounded-xl shadow-md p-5 overflow-y-auto">

     
        <div className="flex gap-6 border-b pb-3 mb-4 text-sm">
          <button className="text-blue-600 border-b-2 border-blue-600 pb-1">
            Public Reply
          </button>
          <button className="text-gray-500">
            Private Comment
          </button>
        </div>

        
        <div className="border rounded-lg p-4 mb-6">
          <p className="text-xs text-gray-500 mb-2">
            To: Alison Westervelt
          </p>

          <textarea
            placeholder="Add a reply..."
            className="w-full resize-none outline-none text-sm mb-3"
            rows="3"
          />

          <div className="flex justify-between text-sm text-gray-500">
            <div className="flex gap-3">
              <span>B</span>
              <span>I</span>
              <span>📎</span>
            </div>

            <button className="bg-blue-600 text-white px-4 py-1 rounded-md text-xs">
              Send
            </button>
          </div>
        </div>

      
        <div className="border rounded-lg p-4 mb-4">
          <p className="font-medium text-sm">Allie Harmon</p>
          <p className="text-xs text-gray-500 mb-2">
            Feb 9, 2022 10:31 AM
          </p>

          <p className="text-sm text-gray-700">
            Ex beatae aliquid mollitia. Enim doloremque molestiae voluptatem
            recusandae.
          </p>
        </div>

      </div>
    </div>
  );
}

export default TicketDetail;