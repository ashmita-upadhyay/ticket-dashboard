import React from "react"

function Todo(){
  return (
    <div className="">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold">My Tickets</h3>
        <span className="text-xs text-gray-500">9</span>
      </div>

      <input
        type="text"
        placeholder="Search tickets"
        className="w-full mb-4 px-3 py-2 border rounded-md text-sm outline-none"
      />

      <div className="bg-white p-3 rounded-lg shadow-sm mb-3 cursor-pointer hover:bg-gray-100">
        <p className="font-medium text-sm mb-1">
          Laudantium neque veritatis
        </p>

        <div className="flex justify-between items-center text-xs text-gray-500">
          <span>OPS-102</span>
          <div className="flex items-center gap-2">
            <span className="px-2 py-1 bg-blue-100 text-blue-600 rounded-md">
              To Do
            </span>
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Todo;
