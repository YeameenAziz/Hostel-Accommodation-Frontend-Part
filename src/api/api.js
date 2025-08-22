const API_URL = 'http://localhost:4000'; // Ensure this is correct and matches your backend

// Fetch all laundry reservations
export const fetchAllLaundry = async () => {
  const response = await fetch(`${API_URL}/laundry`);
  return response.json();
};

// Search a laundry reservation by user_id
export const searchLaundry = async (user_id) => {
  const response = await fetch(`${API_URL}/laundry/searchLaundry/${user_id}`);
  return response.json();
};

// Add a new laundry reservation
export const addNewLaundry = async (laundryData) => {
  const response = await fetch(`${API_URL}/laundry/addNewLaundry`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(laundryData),
  });
  return response.json();
};

// Update a laundry reservation
export const updateLaundry = async (user_id, updatedData) => {
  const response = await fetch(`${API_URL}/laundry/updateLaundry/${user_id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updatedData),
  });
  return response.json();
};

// Delete a laundry reservation
export const deleteLaundry = async (user_id) => {
  const response = await fetch(`${API_URL}/laundry/deleteLaundry/${user_id}`, {
    method: 'DELETE',
  });
  return response.json();
};

// Fetch all rooms
export const fetchAllRooms = async () => {
  const response = await fetch(`${API_URL}/room/showAllRoom`);
  return response.json();
};

// Search a room by room_id
export const searchRoom = async (room_id) => {
  const response = await fetch(`${API_URL}/room/searchRoom/${room_id}`);
  return response.json();
};

// Add a new room
export const addNewRoom = async (roomData) => {
  const response = await fetch(`${API_URL}/room/addNewRoom`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(roomData),
  });
  return response.json();
};

// Update a room
export const updateRoom = async (room_id, updatedData) => {
  const response = await fetch(`${API_URL}/room/updateRoom/${room_id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updatedData),
  });
  return response.json();
};

// Delete a room
export const deleteRoom = async (room_id) => {
  const response = await fetch(`${API_URL}/room/deleteRoom/${room_id}`, {
    method: 'DELETE',
  });
  return response.json();
};

// Fetch all reservations for a user
export const fetchAllReservations = async (user_id) => {
  const response = await fetch(`${API_URL}/reservations/user/${user_id}`);
  return response.json();
};

// Fetch notifications for a user
export const fetchUserNotifications = async (user_id) => {
  const response = await fetch(`${API_URL}/notifications/user/${user_id}`);
  return response.json();
};
