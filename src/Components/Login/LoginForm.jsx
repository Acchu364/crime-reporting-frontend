import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import bgImage from "../Login/file.png";

const LoginForm = ({ setIsLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:8080/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Login failed ❌");
        return;
      }

      setError("");

      localStorage.setItem("token", data.token);

      localStorage.setItem(
        "user",
        JSON.stringify({
          userId: data.user.userId,
          username: data.user.username,
          role: data.user.role,
        })
      );

      localStorage.setItem("userId", data.user.userId);
      localStorage.setItem("role", data.user.role);

      if (data.user.role === "admin") {
        navigate("/admin");
      } else if (data.user.role === "police") {
        navigate("/police");
      } else {
        navigate("/citizen");
      }
    } catch (err) {
      console.log(err);
      setError("Server not reachable ❌");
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
              Username
            </label>
            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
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
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="px-3 py-2 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-red-500 outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 text-white font-semibold py-2.5 rounded-lg shadow-md"
          >
            Login
          </button>

          <p className="text-center text-sm text-gray-600">
            Don’t have an account?{" "}
            <button
              type="button"
              onClick={() => setIsLogin(false)}
              className="text-red-600 font-medium hover:underline"
            >
              Sign up
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;