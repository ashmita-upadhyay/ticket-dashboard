import React, { useState } from "react";

import TicketsideBar from "../Components/TicketsideBar";
import Iconbar from "../Components/Iconbar";
import MidList from "../Components/MidList";
import TicketDetail from "../Components/TicketDetail";
import Todo from "../Components/Todo";

function Dashboard() {
  const [hideViews, setHideViews] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-gray-100">

      <div className="hidden md:block">
        <Iconbar />
      </div>

      {/* Ticket Views (hide/show on slider click) */}
      <div className={`hidden lg:block ${hideViews ? "lg:hidden" : ""}`}>
        <TicketsideBar />
      </div>

      {/* My Tickets */}
      <div className="hidden md:block">
        <MidList hideViews={hideViews} setHideViews={setHideViews} />
      </div>

      {/* Main */}
      <div className="flex-1 min-w-0">
        <TicketDetail />
      </div>

      {/* Right panel */}
      <div className="hidden xl:block">
        <Todo />
      </div>
    </div>
  );
}

export default Dashboard;
