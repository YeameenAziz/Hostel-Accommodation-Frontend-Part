"use client"; // Add this line at the top

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation"; // For routing

export default function UserSidebar() { // Function name corrected
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const router = useRouter();

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  // Handle Logout function
  const handleLogout = () => {
    // Clear the stored user data and token from localStorage
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // Redirect to the login page
    router.push("/login");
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
          <Link href="/" className="flex items-center mb-6">
            <span className="text-2xl font-bold">HostelBooking.com</span>
          </Link>

          {/* Sidebar Links */}
          <ul className="space-y-2 font-medium">
            <li>
              <Link
                href="/usercart"
                className="flex items-center p-2 text-gray-300 hover:bg-gray-700 rounded-lg"
              >
                <span>My Management</span>
              </Link>
            </li>
            <li>
              {/* Call the handleLogout function on click */}
              <button
                onClick={handleLogout}
                className="flex items-center p-2 text-gray-300 hover:bg-gray-700 rounded-lg w-full text-left"
              >
                <span>Logout</span>
              </button>
            </li>
          </ul>
        </div>
      </aside>
    </>
  );
}
