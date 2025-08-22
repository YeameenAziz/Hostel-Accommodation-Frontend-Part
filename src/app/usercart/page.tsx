"use client";

import React, { useEffect, useState } from "react";
import { fetchAllReservations, fetchUserNotifications } from "../../api/api"; // Assuming these API functions exist
import UserSidebar from "../components/userSidebar"; // Sidebar Component

const UserCart: React.FC = () => {
  const [reservations, setReservations] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [recentReservation, setRecentReservation] = useState<any | null>(null);
  const user_id = "user-id"; // Replace with the actual user id, can be fetched from user context or session

  useEffect(() => {
    // Fetch user reservations and notifications when component mounts
    const fetchData = async () => {
      const reservationsData = await fetchAllReservations(user_id);
      const notificationsData = await fetchUserNotifications(user_id);
      setReservations(reservationsData);
      setNotifications(notificationsData);

      // Check for recent reservation in localStorage
      const storedReservation = localStorage.getItem("reservation");
      if (storedReservation) {
        setRecentReservation(JSON.parse(storedReservation));
      }
    };
    fetchData();
  }, [user_id]);

  // Inline styles
  const styles = {
    userCartContainer: {
      display: "flex",
      backgroundColor: "#333", /* Dark Grey Background */
      minHeight: "100vh",
    },
    userCartContent: {
      flex: 1,
      marginLeft: "250px", /* Space for the sidebar */
      padding: "20px",
      backgroundColor: "#fff", /* White background for content area */
      borderRadius: "8px",
      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
      marginTop: "20px",
    },
    title: {
      textAlign: "center",
      marginBottom: "20px",
      color: "#444", /* Dark grey for the heading */
      fontSize: "2.5rem", /* Larger font size for emphasis */
      fontWeight: "bold", /* Making the title bold */
    },
    section: {
      marginBottom: "20px",
    },
    sectionTitle: {
      fontSize: "1.5rem",
      color: "#444",
    },
    box: {
      backgroundColor: "#f9f9f9",
      padding: "10px",
      marginBottom: "15px",
      border: "1px solid #ddd",
      borderRadius: "8px",
      boxShadow: "0 2px 4px rgba(0, 0, 0, 0.05)",
    },
    notificationMessage: {
      margin: "0",
      color: "#555",
    },
    notificationDate: {
      display: "block",
      marginTop: "5px",
      fontSize: "0.8rem",
      color: "#888",
    },
    reservationHeading: {
      margin: "0 0 10px 0",
      fontSize: "1.25rem",
      color: "#333",
    },
    reservationDetail: {
      margin: "5px 0",
      color: "#555",
    },
  };

  return (
    <div style={styles.userCartContainer}>
      <UserSidebar />
      <div style={styles.userCartContent}>
        <h1 style={styles.title}>Your Hotel Reservations</h1>

        {/* Notifications */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Notifications</h3>
          {notifications.length > 0 ? (
            notifications.map((notification, index) => (
              <div key={index} style={styles.box}>
                <p style={styles.notificationMessage}>{notification.message}</p>
                <small style={styles.notificationDate}>{notification.date}</small>
              </div>
            ))
          ) : (
            <p>No new notifications.</p>
          )}

          {/* Display recent reservation notification */}
          {recentReservation && (
            <div style={styles.box}>
              <h4 style={styles.reservationHeading}>
                Reservation Confirmed for {recentReservation.room_type}
              </h4>
              <p style={styles.reservationDetail}>Price: ৳{recentReservation.room_price}/month</p>
              <p style={styles.reservationDetail}>Room ID: {recentReservation.room_id}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserCart;
