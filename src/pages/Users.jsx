import React from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

const Users = () => {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 bg-gray-100">
        <Header />
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-4">Users List</h2>

          <div className="bg-white shadow rounded overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-blue-700 text-white">
                <tr>
                  <th className="p-3">User ID</th>
                  <th className="p-3">Name</th>
                  <th className="p-3">Role</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    id: "MC001",
                    name: "Abid Husain",
                    role: "Super Admin",
                    email: "abid@example.com",
                    status: "Active",
                  },
                  {
                    id: "MC002",
                    name: "Nisal Gunasekara",
                    role: "Admin",
                    email: "nisal@example.com",
                    status: "Active",
                  },
                  {
                    id: "MC003",
                    name: "Khushi Chauhan",
                    role: "User",
                    email: "khushi@example.com",
                    status: "Inactive",
                  },
                ].map((user, i) => (
                  <tr key={i} className="border-b hover:bg-gray-50">
                    <td className="p-3">{user.id}</td>
                    <td className="p-3">{user.name}</td>
                    <td className="p-3">{user.role}</td>
                    <td className="p-3">{user.email}</td>
                    <td
                      className={`p-3 font-semibold ${
                        user.status === "Active"
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {user.status}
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

export default Users;
