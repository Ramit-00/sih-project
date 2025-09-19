// src/Navbar.jsx
import React from "react";

export default function Navbar({ setPage }) {
  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo / Branding */}
        <div
          className="flex items-center space-x-3 cursor-pointer"
          onClick={() => setPage("home")}
        >
          <div className="bg-white text-indigo-700 rounded-full w-12 h-12 flex items-center justify-center font-extrabold shadow-lg text-lg">
            CG
          </div>
          <div>
            <div className="font-extrabold text-2xl text-white drop-shadow-md">
              CareerGuide
            </div>
            <div className="text-sm text-gray-100 opacity-90">
              Find your path
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex items-center gap-8">
          <button
            onClick={() => setPage("home")}
            className="text-lg font-bold text-white hover:text-yellow-400 transition-colors duration-300"
          >
            Home
          </button>
          <button
            onClick={() => setPage("courses")}
            className="text-lg font-bold text-white hover:text-green-400 transition-colors duration-300"
          >
            Courses
          </button>
          <button
            onClick={() => setPage("guidance")}
            className="text-lg font-bold text-white hover:text-pink-300 transition-colors duration-300"
          >
            Guidance
          </button>
          <button
            onClick={() => setPage("contact")}
            className="text-lg font-bold text-white hover:text-blue-300 transition-colors duration-300"
          >
            Contact
          </button>
        </div>
      </div>
    </nav>
  );
}
