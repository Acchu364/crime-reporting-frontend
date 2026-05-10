import { useEffect, useState } from "react";
import ResponsiveNavbar from "../responsiveNavBar";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Circle,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";
import L from "leaflet";

import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  MenuItem,
  Divider,
  Chip,
  FormControl,
  Select,
} from "@mui/material";

import { io } from "socket.io-client";

// ================= SOCKET =================
const socket = io("http://localhost:8080");

// ================= FIX LEAFLET ICON =================
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.3/dist/images/marker-shadow.png",
});

const PoliceDashboard = () => {
  const [reports, setReports] = useState([]);
  const [allReports, setAllReports] = useState([]);
  const [center, setCenter] = useState([12.9716, 77.5946]);

  const user = JSON.parse(localStorage.getItem("user"));
  const policeId = user?.userId;

  const fetchReports = async () => {
    try {
      const res = await fetch(
        `http://localhost:8080/reports/police/${policeId}`
      );
      const data = await res.json();
      setReports(data);

      const valid = data.find((r) => r.lat && r.lng);
      if (valid) {
        setCenter([Number(valid.lat), Number(valid.lng)]);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const fetchAllReports = async () => {
    try {
      const res = await fetch("http://localhost:8080/reports");
      const data = await res.json();
      setAllReports(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (!policeId) return;

    fetchReports();
    fetchAllReports();

    socket.on("new-report", (report) => {
      if (report.assignedTo === policeId) {
        setReports((prev) => [report, ...prev]);
      }
      setAllReports((prev) => [report, ...prev]);
    });

    socket.on("update-report", (updated) => {
      setReports((prev) =>
        prev.map((r) =>
          r._id === updated._id ? updated : r
        )
      );

      setAllReports((prev) =>
        prev.map((r) =>
          r._id === updated._id ? updated : r
        )
      );
    });

    return () => {
      socket.off("new-report");
      socket.off("update-report");
    };
  }, [policeId]);

  const updateStatus = async (id, status) => {
    try {
      setReports((prev) =>
        prev.map((r) =>
          r._id === id ? { ...r, status } : r
        )
      );

      await fetch(`http://localhost:8080/report/status/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status,
          message: `Status changed to ${status}`,
        }),
      });
    } catch (err) {
      console.log(err);
    }
  };

  const isVideo = (file) => {
    if (!file) return false;
    return file.match(/\.(mp4|webm|ogg)$/i);
  };

  const safeReports = reports.filter((r) => r.lat && r.lng);

  return (
    <>
      <Box sx={{ position: "relative", zIndex: 2000 }}>
        <ResponsiveNavbar />
        <Typography
          variant="h6"
          sx={{
            position: "absolute",
            top: 16,
            left: "50%",
            transform: "translateX(-50%)",
            fontWeight: 600,
            color: "white",
            pointerEvents: "none",
            zIndex: 2001,
          }}
        >
          Police Dashboard
        </Typography>
      </Box>

      <Box
        p={4}
        sx={{
          background: "#020617",
          minHeight: "100vh",
          color: "white",
        }}
      >
        <Grid container spacing={3} mb={4}>
          <Grid item xs={12} md={4}>
            <Card sx={{ bgcolor: "#1e293b", color: "white" }}>
              <CardContent>
                <Typography>Assigned Cases</Typography>
                <Typography variant="h4">{reports.length}</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card sx={{ bgcolor: "#1e293b", color: "white" }}>
              <CardContent>
                <Typography>Pending</Typography>
                <Typography variant="h4">
                  {reports.filter((r) => r.status === "Pending").length}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card sx={{ bgcolor: "#1e293b", color: "white" }}>
              <CardContent>
                <Typography>Resolved</Typography>
                <Typography variant="h4">
                  {reports.filter((r) => r.status === "Resolved").length}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Box
          sx={{
            height: "400px",
            borderRadius: 3,
            overflow: "hidden",
            mb: 5,
          }}
        >
          <MapContainer
            center={center}
            zoom={13}
            style={{ height: "100%", width: "100%" }}
          >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

            {safeReports.map((r) => (
              <Circle
                key={"circle-" + r._id}
                center={[Number(r.lat), Number(r.lng)]}
                radius={800}
                pathOptions={{
                  color: "red",
                  fillColor: "red",
                  fillOpacity: 0.5,
                }}
              >
                <Popup>
                  <b>{r.title}</b>
                  <br />
                  {r.location}
                  <br />
                  Status: {r.status}
                </Popup>
              </Circle>
            ))}

            {safeReports.map((r) => (
              <Marker
                key={r._id}
                position={[Number(r.lat), Number(r.lng)]}
              >
                <Popup>
                  <b>{r.title}</b>
                  <br />
                  {r.location}
                  <br />
                  Status: {r.status}
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </Box>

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
                    {/* ONLY TITLE CHANGED TO RED */}
                    <Typography
                      variant="h4"
                      fontWeight="bold"
                      sx={{
                        mb: 1,
                        color: "red",
                      }}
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
                        color={
                          r.status === "Resolved"
                            ? "success"
                            : r.status === "In Progress"
                            ? "warning"
                            : "error"
                        }
                      />
                    </Box>
                  </Box>

                  <Box>
                    <FormControl fullWidth>
                      <Select
                        value={r.status || ""}
                        onChange={(e) =>
                          updateStatus(r._id, e.target.value)
                        }
                        sx={{
                          bgcolor: "#ffffff",
                          color: "#000",
                          borderRadius: 2,
                          fontWeight: "bold",
                          height: 55,
                        }}
                      >
                        <MenuItem value="Pending">🟡 Pending</MenuItem>
                        <MenuItem value="In Progress">🟠 In Progress</MenuItem>
                        <MenuItem value="Resolved">🟢 Resolved</MenuItem>
                      </Select>
                    </FormControl>

                    <Divider sx={{ my: 2, bgcolor: "gray" }} />

                    <Typography variant="subtitle2">
                      Timeline
                    </Typography>

                    {r.timeline?.length > 0 ? (
                      r.timeline.map((t, i) => (
                        <Typography key={i} fontSize={12}>
                          🕒 {new Date(t.time).toLocaleString()} — {t.status}
                        </Typography>
                      ))
                    ) : (
                      <Typography fontSize={12}>
                        No updates
                      </Typography>
                    )}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {reports.length === 0 && (
          <Typography align="center" mt={5}>
            No assigned reports
          </Typography>
        )}
      </Box>
    </>
  );
};

export default PoliceDashboard;