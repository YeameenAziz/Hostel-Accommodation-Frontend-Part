import React, { useState, useEffect } from "react";
import {
  fetchAllRooms,
  addNewRoom,
  deleteRoom,
  updateRoom,
} from "../../api/api"; // API কল ইম্পোর্ট করুন

const Room = () => {
  const [rooms, setRooms] = useState([]);
  const [newRoomData, setNewRoomData] = useState({
    room_id: "",
    room_type: "",
    room_price: 0,
    rent_month: 0,
    seat_num: 0,
    attached_washRoom: "No",
    attached_balcony: "No",
  });

  const [isEditing, setIsEditing] = useState(null);
  const [editRoomData, setEditRoomData] = useState({});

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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewRoomData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleAddRoom = async () => {
    try {
      await addNewRoom(newRoomData);
      loadRooms();
      alert("Room successfully added! ✅");
      setNewRoomData({
        room_id: "",
        room_type: "",
        room_price: 0,
        rent_month: 0,
        seat_num: 0,
        attached_washRoom: "No",
        attached_balcony: "No",
      });
    } catch (error) {
      console.error("Error adding room:", error);
      alert("Failed to add room! ❌");
    }
  };

  const handleDelete = async (room_id) => {
    if (!window.confirm("Are you sure you want to delete this room?")) {
      return;
    }
    try {
      await deleteRoom(room_id);
      loadRooms();
      alert("Room successfully deleted! ✅");
    } catch (error) {
      console.error("Error deleting room:", error);
      alert("Failed to delete room! ❌");
    }
  };

  const startEditing = (room) => {
    setIsEditing(room.room_id);
    setEditRoomData({ ...room });
  };

  const cancelEditing = () => {
    setIsEditing(null);
    setEditRoomData({});
  };

  const handleEditInputChange = (e) => {
    const { name, value } = e.target;
    setEditRoomData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleUpdateRoom = async (room_id) => {
    try {
      await updateRoom(room_id, editRoomData);
      loadRooms();
      alert("Room successfully updated! ✅");
      setIsEditing(null);
      setEditRoomData({});
    } catch (error) {
      console.error("Error updating room:", error);
      alert("Failed to update room! ❌");
    }
  };

  return (
    <div className="p-4" style={{ backgroundColor: "#f0f0f0" }}>
      <h2 className="text-2xl font-bold mb-4 text-black">Room Management</h2>
      <ul>
        {rooms.map((room) => (
          <li
            key={room.room_id}
            className="border p-4 mb-2 rounded bg-gray-800 text-white shadow"
          >
            {isEditing === room.room_id ? (
              <>
                <label className="text-black font-semibold">Room ID:</label>
                <input
                  type="text"
                  name="room_id"
                  value={editRoomData.room_id}
                  onChange={handleEditInputChange}
                  className="p-2 border rounded text-black bg-white w-full mb-2"
                />
                <label className="text-black font-semibold">Room Type:</label>
                <input
                  type="text"
                  name="room_type"
                  value={editRoomData.room_type}
                  onChange={handleEditInputChange}
                  className="p-2 border rounded text-black bg-white w-full mb-2"
                />
                <label className="text-black font-semibold">Room Price:</label>
                <input
                  type="number"
                  name="room_price"
                  value={editRoomData.room_price}
                  onChange={handleEditInputChange}
                  className="p-2 border rounded text-black bg-white w-full mb-2"
                />
                <label className="text-black font-semibold">Rent Month:</label>
                <input
                  type="number"
                  name="rent_month"
                  value={editRoomData.rent_month}
                  onChange={handleEditInputChange}
                  className="p-2 border rounded text-black bg-white w-full mb-2"
                />
                <label className="text-black font-semibold">Seat Number:</label>
                <input
                  type="number"
                  name="seat_num"
                  value={editRoomData.seat_num}
                  onChange={handleEditInputChange}
                  className="p-2 border rounded text-black bg-white w-full mb-2"
                />
                <label className="text-black font-semibold">Attached Washroom:</label>
                <select
                  name="attached_washRoom"
                  value={editRoomData.attached_washRoom}
                  onChange={handleEditInputChange}
                  className="p-2 border rounded text-black bg-white w-full mb-2"
                >
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
                <label className="text-black font-semibold">Attached Balcony:</label>
                <select
                  name="attached_balcony"
                  value={editRoomData.attached_balcony}
                  onChange={handleEditInputChange}
                  className="p-2 border rounded text-black bg-white w-full mb-2"
                >
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleUpdateRoom(room.room_id)}
                    className="bg-green-700 hover:bg-green-600 text-white px-3 py-1 rounded"
                  >
                    Save
                  </button>
                  <button
                    onClick={cancelEditing}
                    className="bg-gray-500 hover:bg-gray-400 text-white px-3 py-1 rounded"
                  >
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <>
                <p className="text-white font-semibold">
                  <strong>Room ID:</strong> {room.room_id}
                </p>
                <p className="text-white">
                  <strong>Type:</strong> {room.room_type}
                </p>
                <p className="text-white">
                  <strong>Price:</strong> {room.room_price}
                </p>
                <p className="text-white">
                  <strong>Rent Month:</strong> {room.rent_month}
                </p>
                <p className="text-white">
                  <strong>Seat Number:</strong> {room.seat_num}
                </p>
                <p className="text-white">
                  <strong>Attached Washroom:</strong> {room.attached_washRoom}
                </p>
                <p className="text-white">
                  <strong>Attached Balcony:</strong> {room.attached_balcony}
                </p>

                {/* Edit and Delete Buttons */}
                <div className="flex space-x-2 mt-2">
                  <button
                    onClick={() => startEditing(room)}
                    className="bg-blue-900 hover:bg-blue-700 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(room.room_id)}
                    className="bg-red-700 hover:bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>

      <h3 className="text-xl font-semibold mb-2 text-black">Add New Room</h3>
      <div className="flex flex-col space-y-2">
        <label className="text-black font-semibold">Room ID:</label>
        <input
          type="text"
          name="room_id"
          value={newRoomData.room_id}
          onChange={handleInputChange}
          placeholder="Enter Room ID"
          className="p-2 border rounded text-black bg-white"
        />
        <label className="text-black font-semibold">Room Type:</label>
        <input
          type="text"
          name="room_type"
          value={newRoomData.room_type}
          onChange={handleInputChange}
          placeholder="Enter Room Type"
          className="p-2 border rounded text-black bg-white"
        />
        <label className="text-black font-semibold">Room Price:</label>
        <input
          type="number"
          name="room_price"
          value={newRoomData.room_price}
          onChange={handleInputChange}
          placeholder="Enter Room Price"
          className="p-2 border rounded text-black bg-white"
        />
        <label className="text-black font-semibold">Rent Month:</label>
        <input
          type="number"
          name="rent_month"
          value={newRoomData.rent_month}
          onChange={handleInputChange}
          placeholder="Enter Rent Month"
          className="p-2 border rounded text-black bg-white"
        />
        <label className="text-black font-semibold">Seat Number:</label>
        <input
          type="number"
          name="seat_num"
          value={newRoomData.seat_num}
          onChange={handleInputChange}
          placeholder="Enter Seat Numbers"
          className="p-2 border rounded text-black bg-white"
        />
        <label className="text-black font-semibold">Attached Washroom:</label>
        <select
          name="attached_washRoom"
          value={newRoomData.attached_washRoom}
          onChange={handleInputChange}
          className="p-2 border rounded text-black bg-white"
        >
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>
        <label className="text-black font-semibold">Attached Balcony:</label>
        <select
          name="attached_balcony"
          value={newRoomData.attached_balcony}
          onChange={handleInputChange}
          className="p-2 border rounded text-black bg-white"
        >
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>
        <button
          onClick={handleAddRoom}
          className="bg-green-700 hover:bg-green-600 text-white px-4 py-2 rounded mt-2"
        >
          Add Room
        </button>
      </div>
    </div>
  );
};

export default Room;