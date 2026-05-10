import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Chip,
  CardMedia,
  CircularProgress,
  Box,
  Stepper,
  Step,
  StepLabel,
} from "@mui/material";

const steps = ["Pending", "In Progress", "Resolved"];

const getStepIndex = (status) => {
  return steps.indexOf(status);
};

const getStatusColor = (status) => {
  if (status === "Pending") return "warning";
  if (status === "In Progress") return "info";
  if (status === "Resolved") return "success";
  return "default";
};

const isVideo = (url) => {
  if (!url) return false;
  return (
    url.endsWith(".mp4") ||
    url.endsWith(".webm") ||
    url.endsWith(".ogg")
  );
};

const MyReports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let interval;

    const fetchReports = async () => {
      const userId = localStorage.getItem("userId");

      if (!userId) {
        alert("Login first ❌");
        return;
      }

      try {
        const res = await fetch(
          `http://localhost:8080/reports/user/${userId}`
        );
        const data = await res.json();
        setReports(data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
    interval = setInterval(fetchReports, 5000);

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <Box
        sx={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#000",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        p: 4,
        background:
          "radial-gradient(circle at top, #0f172a 0%, #020617 50%, #000 100%)",
        color: "#fff",
      }}
    >
      <Typography
        variant="h4"
        fontWeight="bold"
        sx={{ mb: 4, textAlign: "center" }}
      >
        My Crime Reports
      </Typography>

      <Grid container spacing={3} justifyContent="center">
        {reports.length === 0 ? (
          <Box sx={{ width: "100%", textAlign: "center", mt: 5 }}>
            <Typography sx={{ color: "#94a3b8" }}>
              No reports found
            </Typography>
          </Box>
        ) : (
          reports.map((r) => (
            <Grid item xs={12} sm={6} md={4} key={r._id} sx={{ display: "flex" }}>
              <Card
                sx={{
                  width: "100%",
                  maxWidth: 400,
                  height: 560,
                  margin: "auto",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  background: "rgba(15, 23, 42, 0.9)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid #1e293b",
                  borderRadius: "16px",
                  color: "#fff",
                  transition: "0.3s",
                  overflow: "hidden",
                  "&:hover": {
                    transform: "scale(1.02)",
                  },
                }}
              >
                {/* MEDIA */}
                <Box
                  sx={{
                    height: 220,
                    width: "100%",
                    background: "#000",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    overflow: "hidden",
                  }}
                >
                  {r.fileUrl &&
                    (isVideo(r.fileUrl) ? (
                      <video
                        src={r.fileUrl}
                        controls
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    ) : (
                      <CardMedia
                        component="img"
                        image={r.fileUrl}
                        alt="Evidence"
                        sx={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    ))}
                </Box>

                <CardContent
                  sx={{
                    flexGrow: 1,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <Box>
                    <Typography variant="h6" fontWeight="bold" noWrap>
                      {r.title}
                    </Typography>

                    <Chip
                      label={r.status}
                      color={getStatusColor(r.status)}
                      sx={{ mt: 1, mb: 2 }}
                    />

                    <Stepper
                      activeStep={getStepIndex(r.status)}
                      alternativeLabel
                      sx={{
                        mb: 2,
                        "& .MuiStepLabel-label": {
                          color: "#e2e8f0",
                          fontWeight: 600,
                          fontSize: "0.75rem",
                        },
                        "& .MuiStepIcon-root": {
                          color: "#475569",
                          fontSize: "1.4rem",
                        },
                        "& .Mui-active .MuiStepIcon-root": {
                          color: "#3b82f6",
                        },
                        "& .Mui-completed .MuiStepIcon-root": {
                          color: "#22c55e",
                        },
                        "& .MuiStepConnector-line": {
                          borderColor: "#334155",
                          borderTopWidth: 2,
                        },
                      }}
                    >
                      {steps.map((label) => (
                        <Step key={label}>
                          <StepLabel>{label}</StepLabel>
                        </Step>
                      ))}
                    </Stepper>

                    <Typography sx={{ color: "#cbd5e1", fontSize: 13 }}>
                      <b>Type:</b> {r.type}
                    </Typography>

                    {/* ✅ FULL LOCATION SHOWN */}
                    <Typography
                      sx={{
                        color: "#cbd5e1",
                        fontSize: 13,
                        whiteSpace: "normal",
                        wordBreak: "break-word",
                        mt: 0.5,
                      }}
                    >
                      <b>Location:</b> {r.location}
                    </Typography>

                    <Typography sx={{ color: "#cbd5e1", fontSize: 13 }}>
                      <b>Date:</b> {r.datetime}
                    </Typography>

                    <Typography
                      sx={{
                        color: "#94a3b8",
                        mt: 1,
                        fontSize: 12,
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {r.description}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))
        )}
      </Grid>
    </Box>
  );
};

export default MyReports;