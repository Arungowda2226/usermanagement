import React from "react";

function Sidebar({ selectedMenu, setSelectedMenu }) {
  const menus = ["Attendance", "Leave", "Holidays", "Timesheet", "Video", "CRM"];

  return (
    <div className="w-64 bg-white shadow-md p-4">
      <h2 className="text-xl font-bold mb-6">User Management</h2>
      <ul className="space-y-4">
        {menus.map((menu) => (
          <li
            key={menu}
            className={`cursor-pointer ${
              selectedMenu === menu ? "font-semibold text-blue-600" : ""
            }`}
            onClick={() => setSelectedMenu(menu)}
          >
            {menu}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;
