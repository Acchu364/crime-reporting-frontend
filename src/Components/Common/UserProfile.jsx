import React from "react";
import { Box, Typography, Button, Chip, Avatar } from "@mui/material";

const UserProfile = () => {
  let user = null;

  try {
    const data = localStorage.getItem("user");
    user = data ? JSON.parse(data) : null;
  } catch {
    user = null;
  }

  const initials = user?.username
    ? user.username[0].toUpperCase()
    : "U";

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "radial-gradient(circle at top, #0f172a, #020617, #000)",
        color: "#fff",
        p: 3,
      }}
    >
      <Box
        sx={{
          width: 420,
          p: 4,
          borderRadius: 3,
          background: "rgba(15, 23, 42, 0.85)",
          border: "1px solid #1e293b",
          textAlign: "center",
        }}
      >
        <Avatar
          sx={{
            width: 80,
            height: 80,
            mx: "auto",
            bgcolor: "#2563eb",
            fontSize: 30,
          }}
        >
          {initials}
        </Avatar>

        <Typography variant="h5" mt={2}>
          {user?.username || "Guest"}
        </Typography>

        <Chip
          label={user?.role || "citizen"}
          sx={{ mt: 2, background: "#1d4ed8", color: "#fff" }}
        />

        <Typography sx={{ mt: 2, color: "#94a3b8" }}>
          User ID: {user?.userId}
        </Typography>

        <Button
          sx={{ mt: 3, width: "100%", background: "#dc2626" }}
          variant="contained"
          onClick={() => {
            localStorage.clear();
            window.location.href = "/";
          }}
        >
          Logout
        </Button>
      </Box>
    </Box>
  );
};

export default UserProfile;