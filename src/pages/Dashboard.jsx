import React from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { FaUser, FaBook, FaBookOpen, FaSyncAlt } from "react-icons/fa";

const Dashboard = () => {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 bg-gray-100">
        <Header />

        <div className="p-6 grid grid-cols-3 gap-6">
          <div className="bg-white shadow p-4 flex items-center gap-4 rounded">
            <FaUser className="text-3xl text-blue-600" />
            <div>
              <p className="text-2xl font-bold">0150</p>
              <p className="text-sm text-gray-500">Total User Base</p>
            </div>
          </div>

          <div className="bg-white shadow p-4 flex items-center gap-4 rounded">
            <FaBook className="text-3xl text-blue-600" />
            <div>
              <p className="text-2xl font-bold">01500</p>
              <p className="text-sm text-gray-500">Total Book Count</p>
            </div>
          </div>

          <div className="bg-white shadow p-4 flex items-center gap-4 rounded">
            <FaBookOpen className="text-3xl text-blue-600" />
            <div>
              <p className="text-2xl font-bold">1010</p>
              <p className="text-sm text-gray-500">Total Available Book</p>
            </div>
          </div>

          <div className="bg-white shadow p-4 col-span-1 rounded">
            <h3 className="font-semibold mb-3">Overdue Borrowers</h3>
            <div className="space-y-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-center justify-between p-2 border rounded">
                  <div>
                    <p className="font-medium">Abid Husain</p>
                    <p className="text-xs text-gray-500">ID: MCAAD250007</p>
                  </div>
                  <FaSyncAlt className="text-gray-500" />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white shadow p-4 col-span-1 rounded">
            <h3 className="font-semibold mb-3">BookWorm Admins</h3>
            <div className="space-y-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between p-2 border rounded">
                  <div>
                    <p className="font-medium">Nisal Gunasekara</p>
                    <p className="text-xs text-gray-500">Admin ID: 1</p>
                  </div>
                  <span className="text-green-500 text-sm">● Active</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white shadow p-4 col-span-1 rounded">
            <h3 className="font-semibold mb-3">Branch Network</h3>
            <div className="space-y-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-center justify-between p-2 border rounded">
                  <div>
                    <p className="font-medium">BookWorm - Matara</p>
                    <p className="text-xs text-gray-500">Branch ID: 1</p>
                  </div>
                  <FaSyncAlt className="text-gray-500" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
