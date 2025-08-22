"use client"; // Ensure client-side rendering

import { useState } from "react";
import { useRouter } from "next/navigation";
import DashSidebar from "../components/DashSidebar";
import Navbar from "../components/Navbar"; // Navbar component import
import Laundry from "../components/Laundry"; // Laundry component import
import Room from "../components/Room"; // Room component import

export default function Dashboard() {
  const router = useRouter();
  const [selectedModule, setSelectedModule] = useState("welcome");

  const handleLogout = () => {
    localStorage.removeItem("token"); // Remove token
    localStorage.removeItem("user");  // Remove user info if stored
    router.push("/login"); // Redirect to login page
  };

  const renderModule = () => {
    switch (selectedModule) {
      case "rooms":
        return <Room />; // Room component render
      case "meals":
        return <div id="meals">Meals Module</div>;
      case "laundry":
        return <Laundry userId={null} />; // User ID is null since no auth check
      case "play-zone":
        return <div id="play-zone">Play Zone Module</div>;
      case "complain-box":
        return <div id="complain-box">Complain Box Module</div>;
      case "notice":
        return <div id="notice">Notice Module</div>;
      case "gym":
        return <div id="gym">Gym Module</div>;
      default:
        return <div>Welcome to the Dashboard</div>;
    }
  };

  return (
    <div className="relative flex min-h-screen bg-white dark:bg-gray-900">
      <DashSidebar handleLogout={handleLogout} setSelectedModule={setSelectedModule} />
      
      {/* Add Navbar here */}
      <div className="flex-1 flex flex-col">
        <Navbar handleLogout={handleLogout} />

        <main className="flex-1 p-8 bg-gray-100 dark:bg-gray-800 rounded-lg shadow-md text-gray-900 dark:text-white">
          <h1 className="text-4xl font-bold text-primary-600 mb-4">Dashboard</h1>
          <p className="text-gray-500 dark:text-gray-400 mb-6">Welcome to your personalized dashboard!</p>

          {/* Render selected module */}
          <div className="bg-gray-200 dark:bg-gray-700 p-6 rounded-lg shadow-md">
            {renderModule()}
          </div>
        </main>
      </div>
    </div>
  );
}
