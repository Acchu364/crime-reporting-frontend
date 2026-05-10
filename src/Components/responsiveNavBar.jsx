import React, { useEffect, useState } from "react";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { useNavigate } from "react-router-dom";

function ProfileDropdown() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loadUser = () => {
      try {
        const data = localStorage.getItem("user");
        setUser(data ? JSON.parse(data) : null);
      } catch {
        setUser(null);
      }
    };

    loadUser();
    window.addEventListener("storage", loadUser);
    return () => window.removeEventListener("storage", loadUser);
  }, []);

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <Menu as="div" className="relative">
      <MenuButton className="flex items-center gap-2">
        <div className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
          {user?.username?.[0]?.toUpperCase() || "U"}
        </div>
      </MenuButton>

      <MenuItems className="absolute right-0 mt-2 w-52 bg-white text-black rounded-md shadow-lg z-50 overflow-hidden">

        <MenuItem>
          <div className="px-4 py-2 border-b text-gray-700 font-semibold">
            {user?.username || "Guest"}
          </div>
        </MenuItem>

        <MenuItem>
          {({ active }) => (
            <button
              onClick={() => navigate("/profile")}
              className={`${active ? "bg-gray-100" : ""} w-full text-left px-4 py-2`}
            >
              👤 Profile
            </button>
          )}
        </MenuItem>

        <MenuItem>
          {({ active }) => (
            <button
              onClick={() => navigate("/settings")}
              className={`${active ? "bg-gray-100" : ""} w-full text-left px-4 py-2`}
            >
              ⚙️ Settings
            </button>
          )}
        </MenuItem>

        {user?.role && (
          <MenuItem>
            <div className="px-4 py-2 text-sm text-gray-500 border-t">
              Role: {user.role}
            </div>
          </MenuItem>
        )}

        <MenuItem>
          {({ active }) => (
            <button
              onClick={logout}
              className={`${active ? "bg-red-100" : ""} w-full text-left px-4 py-2 text-red-600`}
            >
              🚪 Logout
            </button>
          )}
        </MenuItem>

      </MenuItems>
    </Menu>
  );
}

export default function ResponsiveNavbar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const data = localStorage.getItem("user");
    setUser(data ? JSON.parse(data) : null);
  }, []);

  return (
    <nav className="bg-gray-900 text-white px-6 py-3 flex items-center justify-between">

      {/* LEFT */}
      <div className="w-1/4">
        <h1 className="font-bold text-lg tracking-wide">
          Crime Portal
        </h1>
      </div>

      {/* CENTER */}
      <div className="w-2/4 flex justify-center items-center gap-3">
        {user?.role === "admin" && (
          <span
            onClick={() => navigate("/admin")}
            className="font-bold text-lg text-blue-400 cursor-pointer hover:text-blue-300"
          >
            Admin Dashboard
          </span>
        )}
      </div>

      {/* RIGHT */}
      <div className="w-1/4 flex justify-end">
        <ProfileDropdown />
      </div>

    </nav>
  );
}