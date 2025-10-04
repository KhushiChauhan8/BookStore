import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { FaSearch, FaPlus } from "react-icons/fa";
import AddBookModal from "../components/AddBookModal";

const Books = () => {
  const [activeTab, setActiveTab] = useState("added");
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);

  const [books, setBooks] = useState(
    Array(10).fill({
      srNo: "001",
      name: "Ek Tum aur Meri Soch...",
      bookQ: "001 Books",
      date: "24 - 09 - 2025",
      qr: "Open QR or Show ID",
      addedBy: "Aabid Husain",
    })
  );

  const filteredBooks = books.filter((book) =>
    book.srNo.includes(searchTerm)
  );

  const handleAddBook = (newBook) => {
    setBooks([...books, { srNo: Date.now(), ...newBook }]);
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 bg-gray-100">
        <Header />

        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <div className="flex space-x-2">
              <button
                onClick={() => setActiveTab("borrowed")}
                className={`px-4 py-2 rounded-t ${
                  activeTab === "borrowed"
                    ? "bg-gray-200 font-semibold"
                    : "bg-white"
                }`}
              >
                Borrowed Books
              </button>
              <button
                onClick={() => setActiveTab("added")}
                className={`px-4 py-2 rounded-t ${
                  activeTab === "added"
                    ? "bg-gray-200 font-semibold"
                    : "bg-white"
                }`}
              >
                Added Books
              </button>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowAddModal(true)} 
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded shadow"
              >
                <FaPlus /> Add Book
              </button>

              <div className="flex items-center border rounded px-2">
                <input
                  type="text"
                  placeholder="Search by ID"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="px-2 py-1 outline-none"
                />
                <FaSearch className="text-gray-500" />
              </div>
            </div>
          </div>

          <div className="bg-white shadow rounded overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-3">Sr. No</th>
                  <th className="p-3">Book Name</th>
                  <th className="p-3">Book Q.</th>
                  <th className="p-3">Added Date</th>
                  <th className="p-3">Book QR / ID</th>
                  <th className="p-3">Added by</th>
                </tr>
              </thead>
              <tbody>
                {filteredBooks.map((book, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="p-3">{book.srNo}</td>
                    <td className="p-3">{book.name}</td>
                    <td className="p-3">{book.bookQ}</td>
                    <td className="p-3">{book.date}</td>
                    <td className="p-3 text-blue-600 cursor-pointer">
                      {book.qr}
                    </td>
                    <td className="p-3">{book.addedBy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {showAddModal && (
          <AddBookModal
            onClose={() => setShowAddModal(false)}
            onAdd={handleAddBook}
          />
        )}
      </div>
    </div>
  );
};

export default Books;


