import React from "react";
import ManagerDashboard from "./ManagerDashboard";
import Leaves from "./Leaves";

function DashboardContent({ selectedMenu }) {
  switch (selectedMenu) {
    case "Attendance":
      return <ManagerDashboard />;
    case "Leave":
      return <Leaves/>;
    case "Holidays":
      return <div className="p-6">Holidays Information</div>;
    case "Timesheet":
      return <div className="p-6">Timesheet Page</div>;
    case "Video":
      return <div className="p-6">Video Meeting Page</div>;
    case "CRM":
      return <div className="p-6">CRM Page</div>;
    default:
      return <div className="p-6">Welcome to the Employee Portal</div>;
  }
}

export default DashboardContent;
