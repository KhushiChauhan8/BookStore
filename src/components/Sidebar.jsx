import React from "react";
import { NavLink } from "react-router-dom";
import { FaTachometerAlt, FaBook, FaUsers, FaCodeBranch, FaSignOutAlt, FaClipboardList } from "react-icons/fa";

const Sidebar = () => {
  return (
    <div className="w-64 bg-blue-700 text-white min-h-screen flex flex-col">
      <div className="flex items-center gap-2 p-4 text-xl font-bold border-b border-blue-600">
        <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="Logo" className="w-8 h-8" />
        <span>BookStore</span>
      </div>
      <nav className="flex-1 px-2 py-4">
        <NavLink to="/dashboard" className="flex items-center gap-3 p-2 rounded hover:bg-blue-600">
          <FaTachometerAlt /> Dashboard
        </NavLink>
        <NavLink to="/borrowed" className="flex items-center gap-3 p-2 rounded hover:bg-blue-600">
          <FaClipboardList /> Borrowed
        </NavLink>
        <NavLink to="/books" className="flex items-center gap-3 p-2 rounded hover:bg-blue-600">
          <FaBook /> Books
        </NavLink>
        <NavLink to="/users" className="flex items-center gap-3 p-2 rounded hover:bg-blue-600">
          <FaUsers /> Users
        </NavLink>
        <NavLink to="/branches" className="flex items-center gap-3 p-2 rounded hover:bg-blue-600">
          <FaCodeBranch /> Branches
        </NavLink>
      </nav>
      <div className="p-4 border-t border-blue-600">
        <button className="flex items-center gap-3 p-2 w-full text-left hover:bg-blue-600 rounded">
          <FaSignOutAlt /> Log Out
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
