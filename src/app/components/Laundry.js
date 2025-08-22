// components/Laundry.js

import React, { useState, useEffect } from "react";
import {
  fetchAllLaundry,
  addNewLaundry,
  deleteLaundry,
  updateLaundry,
} from "../../api/api"; // Corrected path

const Laundry = ({ userId }) => {
  const [laundryReservations, setLaundryReservations] = useState([]);
  const [newLaundryData, setNewLaundryData] = useState({
    user_id: userId || "",
    username: "",
    laundry_type: "",
    items: "",
    delivery_method: "",
    notes: "",
  });

  const [isEditing, setIsEditing] = useState(null);
  const [editLaundryData, setEditLaundryData] = useState({});

  useEffect(() => {
    loadLaundryReservations();
  }, []);

  const loadLaundryReservations = async () => {
    try {
      const data = await fetchAllLaundry();
      setLaundryReservations(data.laundryReservations.data || []);
    } catch (error) {
      console.error("Error loading laundry reservations:", error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewLaundryData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleAddLaundry = async () => {
    if (!newLaundryData.user_id) {
      alert("Error: User ID is missing!");
      return;
    }

    try {
      await addNewLaundry(newLaundryData);
      loadLaundryReservations();
      alert("Laundry successfully added! ✅");
      setNewLaundryData({
        user_id: newLaundryData.user_id,
        username: "",
        laundry_type: "",
        items: "",
        delivery_method: "",
        notes: "",
      });
    } catch (error) {
      console.error("Error adding laundry:", error);
      alert("Failed to add laundry! ❌");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this laundry entry?")) {
      return;
    }
    try {
      console.log(`Deleting laundry with ID: ${id}`);
      await deleteLaundry(id);
      loadLaundryReservations();
      alert("Laundry successfully deleted! ✅");
    } catch (error) {
      console.error("Error deleting laundry:", error);
      alert("Failed to delete laundry! ❌");
    }
  };

  const startEditing = (reservation) => {
    setIsEditing(reservation.id);
    setEditLaundryData({ ...reservation });
  };

  const cancelEditing = () => {
    setIsEditing(null);
    setEditLaundryData({});
  };

  const handleEditInputChange = (e) => {
    const { name, value } = e.target;
    setEditLaundryData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleUpdateLaundry = async (id) => {
    try {
      console.log(`Updating laundry with ID: ${id}`, editLaundryData);
      await updateLaundry(id, editLaundryData);
      loadLaundryReservations();
      alert("Laundry successfully updated! ✅");
      setIsEditing(null);
      setEditLaundryData({});
    } catch (error) {
      console.error("Error updating laundry:", error);
      alert("Failed to update laundry! ❌");
    }
  };

  return (
    <div className="p-4" style={{ backgroundColor: "#f0f0f0" }}>
      <h2 className="text-2xl font-bold mb-4 text-black">Laundry Reservations</h2>
      <ul>
        {laundryReservations.map((reservation) => (
          <li
            key={reservation.id}
            className="border p-4 mb-2 rounded bg-gray-800 text-white shadow"
          >
            {isEditing === reservation.id ? (
              <>
                <input
                  type="text"
                  name="username"
                  value={editLaundryData.username}
                  onChange={handleEditInputChange}
                  className="p-2 border rounded text-black bg-white w-full mb-2"
                />
                <input
                  type="text"
                  name="laundry_type"
                  value={editLaundryData.laundry_type}
                  onChange={handleEditInputChange}
                  className="p-2 border rounded text-black bg-white w-full mb-2"
                />
                <input
                  type="text"
                  name="items"
                  value={editLaundryData.items}
                  onChange={handleEditInputChange}
                  className="p-2 border rounded text-black bg-white w-full mb-2"
                />
                <input
                  type="text"
                  name="delivery_method"
                  value={editLaundryData.delivery_method}
                  onChange={handleEditInputChange}
                  className="p-2 border rounded text-black bg-white w-full mb-2"
                />
                <textarea
                  name="notes"
                  value={editLaundryData.notes}
                  onChange={handleEditInputChange}
                  className="p-2 border rounded text-black bg-white w-full mb-2"
                />
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleUpdateLaundry(reservation.id)}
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
                  <strong>User:</strong> {reservation.username}
                </p>
                <p className="text-white">
                  <strong>Type:</strong> {reservation.laundry_type}
                </p>
                <p className="text-white">
                  <strong>Items:</strong> {reservation.items}
                </p>
                <p className="text-white">
                  <strong>Delivery:</strong> {reservation.delivery_method}
                </p>
                <p className="text-white">
                  <strong>Notes:</strong> {reservation.notes || "None"}
                </p>

                {/* Edit and Delete Buttons */}
                <div className="flex space-x-2 mt-2">
                  <button
                    onClick={() => startEditing(reservation)}
                    className="bg-blue-900 hover:bg-blue-700 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(reservation.id)}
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

      <h3 className="text-xl font-semibold mb-2 text-black">Add New Laundry Reservation</h3>
      <div className="flex flex-col space-y-2">
        <input
          type="text"
          name="user_id"
          value={newLaundryData.user_id}
          onChange={handleInputChange}
          placeholder="User ID"
          className="p-2 border rounded text-black bg-white"
        />
        <input
          type="text"
          name="username"
          value={newLaundryData.username}
          onChange={handleInputChange}
          placeholder="Username"
          className="p-2 border rounded text-black bg-white"
        />
        <input
          type="text"
          name="laundry_type"
          value={newLaundryData.laundry_type}
          onChange={handleInputChange}
          placeholder="Laundry Type"
          className="p-2 border rounded text-black bg-white"
        />
        <input
          type="text"
          name="items"
          value={newLaundryData.items}
          onChange={handleInputChange}
          placeholder="Items"
          className="p-2 border rounded text-black bg-white"
        />
        <input
          type="text"
          name="delivery_method"
          value={newLaundryData.delivery_method}
          onChange={handleInputChange}
          placeholder="Delivery Method"
          className="p-2 border rounded text-black bg-white"
        />
        <textarea
          name="notes"
          value={newLaundryData.notes}
          onChange={handleInputChange}
          placeholder="Additional Notes"
          className="p-2 border rounded text-black bg-white"
        />
        <button
          onClick={handleAddLaundry}
          className="bg-green-700 hover:bg-green-600 text-white px-4 py-2 rounded mt-2"
        >
          Add Laundry
        </button>
      </div>
    </div>
  );
};

export default Laundry;
