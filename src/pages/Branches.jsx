import React from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

const Branches = () => {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 bg-gray-100">
        <Header />

        <div className="p-6">
          <h2 className="text-xl font-semibold mb-4">Branch Network</h2>

          <div className="bg-white shadow rounded overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-blue-700 text-white">
                <tr>
                  <th className="p-3">Branch ID</th>
                  <th className="p-3">Branch Name</th>
                  <th className="p-3">Location</th>
                  <th className="p-3">Contact</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    id: "B001",
                    name: "BookWorm - Matara",
                    location: "Matara, Sri Lanka",
                    contact: "+94 77 123 4567",
                    status: "Active",
                  },
                  {
                    id: "B002",
                    name: "BookWorm - Colombo",
                    location: "Colombo, Sri Lanka",
                    contact: "+94 71 987 6543",
                    status: "Active",
                  },
                  {
                    id: "B003",
                    name: "BookWorm - Kandy",
                    location: "Kandy, Sri Lanka",
                    contact: "+94 70 222 3344",
                    status: "Inactive",
                  },
                ].map((branch, i) => (
                  <tr key={i} className="border-b hover:bg-gray-50">
                    <td className="p-3">{branch.id}</td>
                    <td className="p-3">{branch.name}</td>
                    <td className="p-3">{branch.location}</td>
                    <td className="p-3">{branch.contact}</td>
                    <td
                      className={`p-3 font-semibold ${
                        branch.status === "Active"
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {branch.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Branches;
