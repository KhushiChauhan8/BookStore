import React from "react";
import { FaTimes, FaCheckCircle } from "react-icons/fa";
import { LuPencil } from "react-icons/lu";

const UpdateBookModal = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-white flex flex-col z-50">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="bg-gray-200 p-2 rounded-lg">
            <LuPencil size={28} className="text-green-600" />
          </div>
          <h2 className="text-xl font-semibold">Update Book</h2>
        </div>
        <button onClick={onClose} className="text-red-500 hover:text-red-700">
          <FaTimes size={20} />
        </button>
      </div>

      <hr />
      <div className="grid grid-cols-2 gap-30 px-25 py-4 opacity-70">
        <div className="relative">
          <input
            type="text"
            defaultValue="Check Book Availability"
            className="w-full border px-3 py-2 rounded-lg pr-10"
          />
          <FaCheckCircle className="absolute top-1/2 right-3 -translate-y-1/2 text-green-600" />
        </div>
        <div className="relative">
          <input
            type="text"
            defaultValue="MCAAD250007"
            className="w-full border px-3 py-2 rounded-lg pr-10"
          />
          <FaCheckCircle className="absolute top-1/2 right-3 -translate-y-1/2 text-green-600" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-8 px-6 py-4">
        <div className="flex gap-3 items-start px-20">
          <img src="/image.png" alt="book" className="w-60 h-50" />
          <div className="text-sm mt-2 space-y-2">
            <p>
              <span className="font-semibold ">Book. Name -</span> Ek Tum aur
              Meri Soch
            </p>
            <p>
              <span className="font-semibold ">Available -</span> 5 Books
            </p>
          </div>
        </div>
        <div className="flex gap-3 items-start px-15">
          <img src="/image.png" alt="student" className="w-60 h-50" />
          <div className="text-sm mt-2 space-y-2">
            <p>
              <span className="font-semibold">Stu. Name -</span> Aabid Husain
            </p>
            <p>
              <span className="font-semibold">Fat. Name -</span> Aabid Husain
            </p>
            <p>
              <span className="font-semibold">Cou. Name -</span> MCA AI & DS
            </p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 w-1/2 gap-6 px-25 py-2 opacity-70">
        {" "}
        <input
          type="text"
          defaultValue="Language"
          className="border px-3 py-2 rounded-lg"
        />{" "}
        <input
          type="text"
          defaultValue="Language"
          className="border px-3 py-2 rounded-lg"
        />{" "}
        <input
          type="text"
          defaultValue="Type"
          className="border px-3 py-2 rounded-lg"
        />{" "}
        <input
          type="text"
          defaultValue="Quantity"
          className="border px-3 py-2 rounded-lg"
        />{" "}
      </div>
      <div className="flex justify-center w-1/2 gap-6 mt-6 pb-6">
        <button
          onClick={onClose}
          className="px-8 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 font-medium"
        >
          CANCEL
        </button>
        <button className="px-8 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium">
          UPDATE
        </button>
      </div>
    </div>
  );
};

export default UpdateBookModal;
