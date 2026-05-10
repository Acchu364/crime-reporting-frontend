import React, { useState } from "react";
import bgImage from "../Login/file.png";

const SignupForm = ({ setIsLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "username") setUsername(value);
    else if (name === "password") setPassword(value);
    else if (name === "email") setEmail(value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://127.0.0.1:8080/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password, email }),
      });

      const data = await response.json();

      if (response.ok) {
        setError("");
        alert("Signup Successful");

        setUsername("");
        setPassword("");
        setEmail("");

        // ✅ redirect to login safely
        if (setIsLogin) setIsLogin(true);

      } else {
        setError(data.message || "Signup failed");
      }
    } catch (error) {
      console.error("Error:", error);
      setError("Server not reachable");
    }
  };

  return (
    <div
      className="h-screen w-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="w-full max-w-md px-4">

        {error && (
          <div className="bg-red-50 border border-red-300 text-red-600 text-sm font-medium px-4 py-2 rounded-lg mb-4 text-center shadow-sm">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="w-full space-y-5 bg-white/80 backdrop-blur-md p-6 rounded-xl shadow-lg border border-gray-100"
        >

          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter email"
              value={email}
              onChange={handleChange}
              required
              className="px-3 py-2 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-red-500 outline-none"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-1">
              Username
            </label>
            <input
              type="text"
              name="username"
              placeholder="Enter username"
              value={username}
              onChange={handleChange}
              required
              className="px-3 py-2 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-red-500 outline-none"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={password}
              onChange={handleChange}
              required
              className="px-3 py-2 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-red-500 outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 text-white font-semibold py-2.5 rounded-lg shadow-md"
          >
            Sign Up
          </button>

          {/* ✅ Toggle to Login */}
          <p className="text-center text-sm text-gray-600">
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => setIsLogin && setIsLogin(true)}
              className="text-red-600 font-medium hover:underline"
            >
              Login
            </button>
          </p>

        </form>
      </div>
    </div>
  );
};

export default SignupForm;