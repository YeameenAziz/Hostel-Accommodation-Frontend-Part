"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const [email, setEmail] = useState(""); // State for email input
  const [password, setPassword] = useState(""); // State for password input
  const [error, setError] = useState(""); // State for error messages
  const [success, setSuccess] = useState(""); // State for success messages
  const router = useRouter(); // Next.js router for navigation

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevent default form submission behavior
    try {
      const res = await fetch("http://localhost:4000/user/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
  
      if (!res.ok) throw new Error("Failed to fetch"); // Check for response status
  
      const data = await res.json();
      localStorage.setItem("token", data.accessToken); // Store JWT token in local storage
      localStorage.setItem("user", JSON.stringify(data.user)); // Store user info in local storage
      console.log("Token stored:", data.accessToken); // Log the token for debugging
  
      // Set success message and handle role-based redirection
      setSuccess("Login successful! Redirecting...");
      setTimeout(() => {
        if (data.user.role === "admin") {
          router.push("/dashboard"); // Redirect to dashboard for admin
        } else if (data.user.role === "user") {
          router.push("/user-home"); // Redirect to home for regular users
        }
      }, 2000);
    } catch (error) {
      setError("Failed to connect to the server. Please try again."); // Set error message
      console.error("Login error:", error); // Log the error for debugging
    }
  };
  

  return (
    <div
      className="py-16 flex items-center justify-center min-h-screen text-gray-200"
      style={{
        backgroundImage:
          "url('https://img.freepik.com/free-vector/low-poly-network-mesh-connection-design_1017-29580.jpg?t=st=1738485033~exp=1738488633~hmac=0b8f364333c07e8dc067e18f73cf6640b5388db9554a05d1ff65a31e5f1406d2&w=1380')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="flex flex-col md:flex-row bg-gray-800 rounded-lg shadow-lg overflow-hidden mx-auto max-w-3xl w-full">
        {/* Left Side Image */}
        <div
          className="hidden md:block md:w-1/2 bg-cover"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1546514714-df0ccc50d7bf?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=667&q=80')",
          }}
        ></div>
        {/* Login Form */}
        <div className="w-full p-8 md:w-1/2 flex flex-col justify-center">
          <h2 className="text-2xl font-semibold text-gray-100 text-center">
            HostelBooking.Com
          </h2>
          <p className="text-xl text-gray-400 text-center">User Login!</p>
          <form onSubmit={handleSubmit} className="space-y-4 mt-6">
            <div>
              <label className="block text-gray-300 text-sm font-bold mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-gray-700 text-gray-200 focus:outline-none focus:shadow-outline border border-gray-600 rounded py-2 px-4 block w-full appearance-none"
                required
              />
            </div>
            <div>
              <label className="block text-gray-300 text-sm font-bold mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-gray-700 text-gray-200 focus:outline-none focus:shadow-outline border border-gray-600 rounded py-2 px-4 block w-full appearance-none"
                required
              />
            </div>
            <button
              type="submit"
              className="bg-gray-600 text-white font-bold py-2 px-4 w-full rounded hover:bg-gray-500"
            >
              Login
            </button>
            {error && (
              <p className="text-red-400 text-sm text-center mt-2">{error}</p> // Display error message
            )}
            {success && (
              <p className="text-green-400 text-sm text-center mt-2">{success}</p> // Display success message
            )}
          </form>
          <div className="mt-6 text-center">
            <p className="text-xs text-gray-400">
              Don't have an account?{" "}
              <a href="http://localhost:3000/register" className="text-blue-500 hover:underline">
                Sign up
              </a>
            </p>
          </div>

          {/* Home Button */}
          <div className="mt-8 text-center">
            <button
              onClick={() => router.push("/")}
              className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
            >
              Go to Home Page
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
