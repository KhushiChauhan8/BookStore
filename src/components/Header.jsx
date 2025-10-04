import React, { useState, useEffect } from "react";
import { FaCog, FaUser, FaBed } from "react-icons/fa";

const Header = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer); // cleanup
  }, []);
  const timeString = currentTime.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const dateString = currentTime.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="flex justify-between items-center bg-white shadow px-6 py-3">
      {/* Left - User */}
      <div className="flex items-center gap-4">
        <FaUser className="text-3xl text-black-600" />

        <div className="flex flex-col">
          <h2 className="font-semibold">Abid Husain</h2>
          <p className="text-sm text-gray-500">Super Admin</p>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className="text-right">
          <p className="text-sm font-bold">{timeString}</p>
          <p className="text-xs text-gray-500">{dateString}</p>
        </div>
        <FaCog className="text-blue-600 text-xl cursor-pointer" />

      </div>
    </div>
  );
};

export default Header;
