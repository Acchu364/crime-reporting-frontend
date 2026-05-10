import React, { useState } from "react";
import { Box, TextField, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Settings = () => {
  const [form, setForm] = useState({
    oldPassword: "",
    newPassword: "",
  });

  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const handleSave = async () => {
    if (!token) {
      alert("Please login again ❌");
      navigate("/");
      return;
    }

    try {
      const res = await fetch("http://localhost:8080/update-password", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          oldPassword: form.oldPassword,
          newPassword: form.newPassword,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Update failed ❌");
        return;
      }

      alert("Password updated successfully ✅");

      // ✅ CLEAR SESSION
      localStorage.clear();

      // ✅ REDIRECT TO LOGIN
      navigate("/");

    } catch (err) {
      console.log(err);
      alert("Server error ❌");
    }
  };

  return (
    <Box sx={{ p: 4, bgcolor: "#000", minHeight: "100vh", color: "#fff" }}>
      <Typography variant="h4">Settings</Typography>

      <TextField
        fullWidth
        label="Old Password"
        type="password"
        value={form.oldPassword}
        sx={{ mt: 2 }}
        onChange={(e) =>
          setForm({ ...form, oldPassword: e.target.value })
        }
        InputLabelProps={{ style: { color: "#aaa" } }}
        InputProps={{ style: { color: "#fff" } }}
      />

      <TextField
        fullWidth
        label="New Password"
        type="password"
        value={form.newPassword}
        sx={{ mt: 2 }}
        onChange={(e) =>
          setForm({ ...form, newPassword: e.target.value })
        }
        InputLabelProps={{ style: { color: "#aaa" } }}
        InputProps={{ style: { color: "#fff" } }}
      />

      <Button
        sx={{ mt: 3, background: "#dc2626" }}
        variant="contained"
        fullWidth
        onClick={handleSave}
      >
        Update Password
      </Button>
    </Box>
  );
};

export default Settings;