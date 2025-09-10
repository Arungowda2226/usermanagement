import React, { useState, useEffect } from "react";
import Profile from "./Profile";

export default function ManagerDashboard() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [loginTime, setLoginTime] = useState(null);
  const [logoutTime, setLogoutTime] = useState(null);
  const [duration, setDuration] = useState(null);
  const [runningTime, setRunningTime] = useState("");
  const [progress, setProgress] = useState(0);
  const [attendanceHistory, setAttendanceHistory] = useState([]);

  // ✅ Timer Effect
  useEffect(() => {
    getHistory();
    let interval = null;

    if (loggedIn && loginTime) {
      interval = setInterval(() => {
        const now = new Date();
        const diffInSeconds = Math.floor((now - loginTime) / 1000);

        const hours = Math.floor(diffInSeconds / 3600);
        const minutes = Math.floor((diffInSeconds % 3600) / 60);
        const seconds = diffInSeconds % 60;

        setRunningTime(
          `${hours.toString().padStart(2, "0")}:${minutes
            .toString()
            .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
        );

        // Progress toward 9 hours
        const percent = Math.min((diffInSeconds / (9 * 3600)) * 100, 100);
        setProgress(percent);
      }, 1000);
    } else {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [loggedIn, loginTime]);

  const getHistory = () => {
    console.log("calling");
    const user = JSON.parse(localStorage.getItem("user"));

    fetch(`http://localhost:4000/api/attendance/${user.id}`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        console.log(data, "thisIsData");
        setAttendanceHistory(data);
      })
      .catch((err) => {
        console.error("thisIsError", err);
      });
  };

  // ✅ Handle Login
  const handleLogin = async () => {
    const user = JSON.parse(localStorage.getItem("user"));

    await fetch("http://localhost:4000/api/attendance/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: user.id }),
    });

    const now = new Date();
    setLoggedIn(true);
    setLoginTime(now);
    setLogoutTime(null);
    setDuration(null);
  };

  // ✅ Handle Logout
  const handleLogout = async () => {
    const user = JSON.parse(localStorage.getItem("user"));

    await fetch("http://localhost:4000/api/attendance/logout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: user.id }),
    });

    const now = new Date();
    setLoggedIn(false);
    setLogoutTime(now);

    // Calculate duration
    const diffInSeconds = Math.floor((now - loginTime) / 1000);
    const hours = Math.floor(diffInSeconds / 3600);
    const minutes = Math.floor((diffInSeconds % 3600) / 60);
    const seconds = diffInSeconds % 60;
    const totalDuration = `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
    setDuration(totalDuration);

    // ✅ Add record to attendance history
    const newRecord = {
      date: now.toLocaleDateString(),
      login: loginTime ? loginTime.toLocaleTimeString() : "--:--",
      logout: now.toLocaleTimeString(),
      duration: totalDuration,
    };

    setAttendanceHistory((prev) => [...prev, newRecord]);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 font-sans">
      <Profile />
      <div className="bg-white rounded-xl p-4 shadow-md mb-6 text-center">
        <h1 className="text-2xl font-bold mb-4">Employee Attendance Panel</h1>

        {!loggedIn ? (
          <button
            onClick={handleLogin}
            className="bg-green-600 text-white px-4 py-2 rounded-md"
          >
            Login
          </button>
        ) : (
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-4 py-2 rounded-md"
          >
            Logout
          </button>
        )}

        {/* Progress Bar */}
        {loggedIn && (
          <div className="mt-6">
            <div className="text-sm text-gray-600 mb-1">
              Time Progress (0 - 9 hours)
            </div>
            <div className="w-full bg-gray-300 rounded-full h-6 overflow-hidden">
              <div
                className="bg-green-500 h-6 transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="text-xs mt-1">{progress.toFixed(2)}%</div>
          </div>
        )}

        {/* Time Details */}
        <div className="mt-6 space-y-2 text-left max-w-md mx-auto bg-gray-50 p-4 rounded-md shadow">
          <p>
            <strong>Login Time:</strong>{" "}
            {loginTime ? loginTime.toLocaleTimeString() : "--:--"}
          </p>
          <p>
            <strong>Logout Time:</strong>{" "}
            {logoutTime ? logoutTime.toLocaleTimeString() : "--:--"}
          </p>
          {loggedIn && (
            <p>
              <strong>Running Time:</strong> {runningTime}
            </p>
          )}
          {duration && !loggedIn && (
            <p>
              <strong>Total Duration:</strong> {duration}
            </p>
          )}
        </div>
      </div>

      {/* ✅ Attendance History Table */}
      <div className="bg-white rounded-xl p-4 shadow-md">
        <h2 className="text-lg font-bold mb-4">Daily Attendance Records</h2>
        {attendanceHistory.length === 0 ? (
          <p className="text-gray-500">No records yet.</p>
        ) : (
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-2 text-left">Date</th>
                <th className="p-2 text-left">Login</th>
                <th className="p-2 text-left">Logout</th>
                <th className="p-2 text-left">Duration</th>
              </tr>
            </thead>
            <tbody>
              {attendanceHistory.map((record, index) => (
                <tr key={index} className="border-b">
                  <td className="p-2">{record.date}</td>
                  <td className="p-2">
                    { record.loginTime}
                  </td>
                  <td className="p-2">{ record.logoutTime}</td>
                  <td className="p-2">{record.duration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
