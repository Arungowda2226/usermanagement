import React from 'react'

function Profile() {
    const user = JSON.parse(localStorage.getItem("user"));
  return (
    <div className="p-6 flex flex-col items-center border-b">
        <img
          src={"https://static.vecteezy.com/system/resources/previews/036/885/313/non_2x/blue-profile-icon-free-png.png"}
          alt="Profile"
          className="w-20 h-20 rounded-full mb-2"
        />
        <h2 className="text-lg font-semibold">{user?.name || "Employee"}</h2>
      </div>
  )
}

export default Profile