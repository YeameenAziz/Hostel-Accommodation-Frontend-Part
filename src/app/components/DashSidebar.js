// components/DashSidebar.js

"use client"; // Ensure client-side rendering

import { useState } from "react";

export default function DashSidebar({ handleLogout, setSelectedModule }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleMenuItemClick = (moduleName) => {
    setSelectedModule(moduleName); // Update the selected module in Dashboard
    toggleSidebar(); // Close the sidebar after selection
  };

  return (
    <>
      {/* Sidebar Toggle Button */}
      <button
        onClick={toggleSidebar}
        className="fixed left-4 top-4 z-50 p-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
      >
        ☰
      </button>

      {/* Overlay */}
      {isSidebarOpen && (
        <div
          onClick={toggleSidebar}
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`w-64 bg-gray-800 text-white h-screen fixed left-0 top-0 overflow-y-auto transform transition-transform duration-300 ease-in-out z-50 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-4">
          {/* Logo */}
          <div className="flex items-center mb-6">
            <span className="text-2xl font-bold">BayHostel.com</span>
          </div>

          {/* Sidebar Menu */}
          <ul className="space-y-2 font-medium">
            <li>
              <button
                onClick={() => handleMenuItemClick("rooms")}
                className="flex items-center w-full p-2 text-gray-300 hover:bg-gray-700 rounded-lg text-left"
              >
                Rooms
              </button>
            </li>
            <li>
              <button
                onClick={() => handleMenuItemClick("meals")}
                className="flex items-center w-full p-2 text-gray-300 hover:bg-gray-700 rounded-lg text-left"
              >
                Meals
              </button>
            </li>
            <li>
              <button
                onClick={() => handleMenuItemClick("laundry")}
                className="flex items-center w-full p-2 text-gray-300 hover:bg-gray-700 rounded-lg text-left"
              >
                Laundry
              </button>
            </li>
            <li>
              <button
                onClick={() => handleMenuItemClick("play-zone")}
                className="flex items-center w-full p-2 text-gray-300 hover:bg-gray-700 rounded-lg text-left"
              >
                Play Zone
              </button>
            </li>
            <li>
              <button
                onClick={() => handleMenuItemClick("complain-box")}
                className="flex items-center w-full p-2 text-gray-300 hover:bg-gray-700 rounded-lg text-left"
              >
                Complain Box
              </button>
            </li>
            <li>
              <button
                onClick={() => handleMenuItemClick("notice")}
                className="flex items-center w-full p-2 text-gray-300 hover:bg-gray-700 rounded-lg text-left"
              >
                Notice
              </button>
            </li>
            <li>
              <button
                onClick={() => handleMenuItemClick("gym")}
                className="flex items-center w-full p-2 text-gray-300 hover:bg-gray-700 rounded-lg text-left"
              >
                Gym
              </button>
            </li>
            <li>
              <button
                onClick={handleLogout}
                className="flex items-center w-full p-2 text-gray-300 hover:bg-gray-700 rounded-lg text-left"
              >
                LogOut
              </button>
            </li>
          </ul>
        </div>
      </aside>
    </>
  );
}
