import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Select,
  MenuItem,
  Chip,
} from "@mui/material";

const AdminPanel = () => {
  const [reports, setReports] = useState([]);
  const [police, setPolice] = useState([]);

  const fetchData = async () => {
    try {
      const [r1, r2] = await Promise.all([
        fetch("http://localhost:8080/reports"),
        fetch("http://localhost:8080/users/police"),
      ]);

      const reportsData = await r1.json();
      const policeData = await r2.json();

      setReports(reportsData);
      setPolice(policeData);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 4000);
    return () => clearInterval(interval);
  }, []);

  const assignPolice = async (reportId, policeId) => {
    if (!policeId) return;

    await fetch(`http://localhost:8080/report/assign/${reportId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ policeId }),
    });

    fetchData();
  };

  const getPoliceName = (id) => {
    const p = police.find((x) => x._id === id);
    return p ? p.username : "Not Assigned";
  };

  const getStatusColor = (status) => {
    if (status === "Pending") return "warning";
    if (status === "In Progress") return "info";
    if (status === "Resolved") return "success";
    return "default";
  };

  const isVideo = (file) => {
    if (!file) return false;
    return file.match(/\.(mp4|webm|ogg)$/i);
  };

  return (
    <Box
      p={4}
      sx={{
        background: "#020617",
        minHeight: "100vh",
        color: "#fff",
      }}
    >
      <Grid container spacing={4}>
        {reports.map((r) => (
          <Grid item xs={12} key={r._id}>
            <Card
              sx={{
                width: "100%",
                height: 420,
                display: "flex",
                flexDirection: "row",
                background: "rgba(15, 23, 42, 0.98)",
                border: "1px solid #1e293b",
                borderRadius: 4,
                overflow: "hidden",
              }}
            >
              {/* MEDIA */}
              <Box
                sx={{
                  width: "45%",
                  height: "100%",
                  background: "#000",
                }}
              >
                {r.file &&
                  (isVideo(r.file) ? (
                    <video
                      src={`http://localhost:8080/uploads/${r.file}`}
                      controls
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  ) : (
                    <img
                      src={`http://localhost:8080/uploads/${r.file}`}
                      alt="report"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  ))}
              </Box>

              {/* CONTENT */}
              <CardContent
                sx={{
                  width: "55%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  p: 4,
                }}
              >
                <Box>
                  <Typography
                    variant="h4"
                    fontWeight="bold"
                    sx={{ mb: 1, color: "#ef4444" }} // 🔴 RED TITLE
                  >
                    {r.title}
                  </Typography>

                  <Typography
                    sx={{
                      color: "#cbd5f5",
                      fontSize: 16,
                      mb: 2,
                    }}
                  >
                    {r.description}
                  </Typography>

                  <Typography
                    sx={{
                      color: "#e2e8f0",
                      fontSize: 15,
                      lineHeight: 1.6,
                      wordBreak: "break-word",
                      mb: 2,
                    }}
                  >
                    📍 {r.location}
                  </Typography>

                  <Box mb={2}>
                    <Chip
                      label={r.status}
                      color={getStatusColor(r.status)}
                      sx={{
                        fontSize: 14,
                        px: 1,
                        py: 0.5,
                      }}
                    />
                  </Box>

                  <Typography
                    sx={{
                      fontSize: 15,
                      color: "#e2e8f0",
                    }}
                  >
                    👮 Assigned: {getPoliceName(r.assignedTo)}
                  </Typography>
                </Box>

                <Box mt={3}>
                  <Select
                    fullWidth
                    value={r.assignedTo || ""}
                    onChange={(e) =>
                      assignPolice(r._id, e.target.value)
                    }
                    sx={{
                      color: "#fff",
                      bgcolor: "#020617",
                      border: "1px solid #334155",
                      borderRadius: 2,
                      height: 55,
                      fontSize: 16,
                      "& .MuiSvgIcon-root": { color: "#fff" },
                    }}
                    MenuProps={{
                      PaperProps: {
                        sx: {
                          bgcolor: "#0f172a",
                          color: "#fff",
                        },
                      },
                    }}
                  >
                    <MenuItem value="">Select Police</MenuItem>
                    {police.map((p) => (
                      <MenuItem key={p._id} value={p._id}>
                        {p.username}
                      </MenuItem>
                    ))}
                  </Select>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {reports.length === 0 && (
        <Typography align="center" mt={5} sx={{ color: "#64748b" }}>
          No reports available
        </Typography>
      )}
    </Box>
  );
};

export default AdminPanel;