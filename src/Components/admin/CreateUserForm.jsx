import { useState } from "react";

const CreateUserForm = ({ onUserCreate }) => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    role: "",
  });

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Error ❌");
        return;
      }

      alert("User Created Successfully ✅");

      setFormData({
        username: "",
        email: "",
        password: "",
        role: "",
      });

      if (onUserCreate) onUserCreate(data.user);

    } catch (error) {
      console.log(error);
      alert("Request Failed ❌");
    }
  };

  return (
    <div className="flex justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-[#0f172a] border border-[#1e293b] p-8 rounded-2xl shadow-xl w-[400px]"
      >

        <div className="mb-4">
          <label className="text-gray-400">Username</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            className="w-full mt-1 p-2 bg-[#020617] text-white border border-[#334155] rounded"
            required
          />
        </div>

        <div className="mb-4">
          <label className="text-gray-400">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full mt-1 p-2 bg-[#020617] text-white border border-[#334155] rounded"
            required
          />
        </div>

        <div className="mb-4">
          <label className="text-gray-400">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="w-full mt-1 p-2 bg-[#020617] text-white border border-[#334155] rounded"
            required
          />
        </div>

        <div className="mb-4">
          <label className="text-gray-400">Role</label>
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full mt-1 p-2 bg-[#020617] text-white border border-[#334155] rounded"
            required
          >
            <option value="">Select</option>
            <option value="police">Police</option>
            <option value="citizen">Citizen</option>
          </select>
        </div>

        <button className="w-full bg-blue-600 hover:bg-blue-700 p-2 rounded font-bold">
          Create User
        </button>

      </form>
    </div>
  );
};

export default CreateUserForm;