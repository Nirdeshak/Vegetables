import React from "react";
import { FaShoppingCart, FaUserCircle, FaSearch } from "react-icons/fa";
import logo from "../assets/Logo/logo.jpg";

export default function Navbar() {
  return (
    <header className="fixed top-0 w-full shadow-md z-50 bg-green-700 text-white px-6 py-4 flex justify-between items-center">
      <div className="flex items-center gap-2">
        <img src={logo} alt="logo" className="h-10 w-auto object-contain" />
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Search Products..."
            className="pl-10 pr-4 py-2 text-black w-40 sm:w-90 focus:outline-none border-2 rounded-full bg-white"
          />
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
        </div>

        <FaShoppingCart className="text-2xl cursor-pointer hover:text-gray-200 transition" />
        <FaUserCircle className="text-2xl cursor-pointer hover:text-gray-200 transition" />
      </div>
    </header>
  );
}
