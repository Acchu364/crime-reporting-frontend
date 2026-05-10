import React, { useEffect, useState } from "react";

const RoleManagement = () => {
  const [users, setUsers] = useState([]);

  const loadUsers = async () => {
    try {
      const res = await fetch("http://localhost:8080/users");
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const changeRole = async (id, role) => {
    try {
      await fetch(`http://localhost:8080/users/role/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role }),
      });

      loadUsers();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="p-6 bg-[#020617] min-h-screen text-white">

      <div className="overflow-x-auto border border-[#1e293b] rounded-2xl shadow-xl">
        <table className="w-full text-left">

          <thead>
            <tr className="bg-[#0f172a] text-gray-300 uppercase text-sm">
              <th className="p-4">Username</th>
              <th className="p-4">Role</th>
              <th className="p-4">Change Role</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u, index) => (
              <tr
                key={u._id}
                className={`border-t border-[#1e293b] ${
                  index % 2 === 0 ? "bg-[#020617]" : "bg-[#020617]/70"
                } hover:bg-[#0f172a]`}
              >
                <td className="p-4 text-white font-medium">
                  {u.username}
                </td>

                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      u.role === "admin"
                        ? "bg-red-500/20 text-red-400"
                        : u.role === "police"
                        ? "bg-green-500/20 text-green-400"
                        : "bg-blue-500/20 text-blue-400"
                    }`}
                  >
                    {u.role}
                  </span>
                </td>

                <td className="p-4">
                  <select
                    value={u.role}
                    onChange={(e) =>
                      changeRole(u._id, e.target.value)
                    }
                    className="w-full bg-[#020617] border border-[#334155] px-3 py-2 rounded text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="citizen">Citizen</option>
                    <option value="police">Police</option>
                    {u.role === "admin" && (
                      <option value="admin" disabled>
                        Admin
                      </option>
                    )}
                  </select>
                </td>

              </tr>
            ))}
          </tbody>

        </table>
      </div>

      {users.length === 0 && (
        <p className="text-center text-gray-500 mt-6">
          No users found
        </p>
      )}

    </div>
  );
};

export default RoleManagement;