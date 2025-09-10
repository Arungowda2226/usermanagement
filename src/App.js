import React, { useState } from "react";
import Login from "./components/Login";
import Sidebar from "./components/Sidebar";
import DashboardContent from "./components/DashboardContent";
import "./App.css";

function App() {
  const [selectedMenu, setSelectedMenu] = useState("Attendance");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar selectedMenu={selectedMenu} setSelectedMenu={setSelectedMenu} />
      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <DashboardContent selectedMenu={selectedMenu} />
      </div>
    </div>
  );
}

export default App;
