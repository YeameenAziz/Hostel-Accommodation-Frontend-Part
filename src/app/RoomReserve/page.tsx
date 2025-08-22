"use client";
import React, { useState, useEffect } from "react";
import UserSidebar from "../components/userSidebar"; // Sidebar import
import { fetchAllRooms } from "../../api/api"; // API কল ইম্পোর্ট করুন

const RoomReserve = () => {
  const [rooms, setRooms] = useState<any[]>([]);

  useEffect(() => {
    loadRooms();
  }, []);

  const loadRooms = async () => {
    try {
      const data = await fetchAllRooms();
      setRooms(data.rooms || []);
    } catch (error) {
      console.error("Error loading rooms:", error);
    }
  };

  const handleReserve = (room: any) => {
    // Store the reservation in localStorage
    const reservation = {
      room_id: room.room_id,
      room_type: room.room_type,
      room_price: room.room_price,
    };
    localStorage.setItem("reservation", JSON.stringify(reservation));
    alert(`Reserving room ${room.room_id}`);
  };

  return (
    <div className="flex min-h-screen bg-gray-900 text-white">
      {/* Sidebar */}
      <div className="w-1/4 bg-gray-800 p-4 min-h-screen">
        <UserSidebar />
      </div>

      {/* Main Content */}
      <div className="w-3/4 p-8">
        <h2 className="text-3xl font-bold text-center mb-8">Available Rooms</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {rooms.map((room) => (
            <div
              key={room.room_id}
              className="bg-gray-800 text-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="mb-4">
                <h3 className="text-2xl font-bold text-green-400">
                  {room.room_type}
                </h3>
                <p className="text-sm text-gray-400">ID: {room.room_id}</p>
              </div>

              {/* Room Type Box */}
              <div className="mb-4 p-3 bg-gray-700 rounded-lg">
                <label className="text-gray-300 font-semibold">Room Type:</label>
                <input
                  type="text"
                  value={room.room_type}
                  readOnly
                  className="block w-full p-2 mt-1 border border-gray-600 rounded-lg bg-gray-800 text-white"
                />
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-gray-300">Price:</span>
                  <span className="text-lg font-bold text-green-400">
                    ৳{room.room_price}/month
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-300">Seats:</span>
                  <span className="font-medium">{room.seat_num}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-300">Washroom:</span>
                  <span
                    className={`font-semibold ${
                      room.attached_washRoom === "Yes"
                        ? "text-green-400"
                        : "text-red-400"
                    }`}
                  >
                    {room.attached_washRoom}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-300">Balcony:</span>
                  <span
                    className={`font-semibold ${
                      room.attached_balcony === "Yes"
                        ? "text-green-400"
                        : "text-red-400"
                    }`}
                  >
                    {room.attached_balcony}
                  </span>
                </div>
              </div>

              <button
                onClick={() => handleReserve(room)}
                className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Reserve Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RoomReserve;
