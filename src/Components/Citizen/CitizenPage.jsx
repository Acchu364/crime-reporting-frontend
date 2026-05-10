import React from "react";
import ResponsiveNavbar from "../responsiveNavBar";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Button,
  Divider,
} from "@mui/material";

import bgImage from "../../assets/AdminImage2.png";

const CitizenPage = () => {
  const navigate = useNavigate();

  return (
    <>
      <ResponsiveNavbar />

      <Box
        sx={{
          minHeight: "100vh",
          width: "100%",

          // ✅ brighter background
          backgroundImage: `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",

          color: "#fff",
          p: 3,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Box textAlign="center" mb={4}>
          <Typography variant="h4" fontWeight="bold">
            Report a Crime, Help Build Safer Community
          </Typography>
          <Typography sx={{ color: "#94a3b8", mt: 1 }}>
            Report incidents securely and anonymously. Your information helps
            protect your community
          </Typography>
        </Box>

        <Box display="flex" justifyContent="center" gap={2} mb={4}>
          <Button
            variant="contained"
            onClick={() => navigate("/my-reports")}
            sx={{ background: "#2563eb", fontWeight: "bold" }}
          >
            View My Reports
          </Button>

          <Button
            variant="contained"
            onClick={() => navigate("/report")}
            sx={{ background: "#dc2626", fontWeight: "bold" }}
          >
            Report Crime
          </Button>
        </Box>

        <Box
          sx={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Grid container spacing={3} sx={{ maxWidth: "1200px" }}>
            <Grid item xs={12} md={4}>
              <Card
                sx={{
                  background: "#000000",
                  border: "1px solid #1e293b",
                  height: "100%",
                }}
              >
                <CardContent>
                  <Typography sx={{ color: "#38bdf8", fontWeight: "bold" }}>
                    📌 How to Report Crime
                  </Typography>
                  <Divider sx={{ my: 2, background: "#1e293b" }} />
                  <Typography sx={{ color: "#cbd5e1" }}>
                    1. Select crime type
                  </Typography>
                  <Typography sx={{ color: "#cbd5e1" }}>
                    2. Enter details
                  </Typography>
                  <Typography sx={{ color: "#cbd5e1" }}>
                    3. Upload evidence
                  </Typography>
                  <Typography sx={{ color: "#cbd5e1" }}>
                    4. Submit report
                  </Typography>
                  <Typography sx={{ color: "#cbd5e1" }}>
                    5. Track status
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={4}>
              <Card
                sx={{
                  background: "#000000",
                  border: "1px solid #1e293b",
                  height: "100%",
                }}
              >
                <CardContent>
                  <Typography sx={{ color: "#34d399", fontWeight: "bold" }}>
                    🛡️ Safety Guidelines
                  </Typography>
                  <Divider sx={{ my: 2, background: "#1e293b" }} />
                  <Typography sx={{ color: "#cbd5e1" }}>
                    • Accurate information only
                  </Typography>
                  <Typography sx={{ color: "#cbd5e1" }}>
                    • No false reports
                  </Typography>
                  <Typography sx={{ color: "#cbd5e1" }}>
                    • Evidence improves action
                  </Typography>
                  <Typography sx={{ color: "#cbd5e1" }}>
                    • Emergency: call 100
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={4}>
              <Card
                sx={{
                  background: "#000000",
                  border: "1px solid #1e293b",
                  height: "100%",
                }}
              >
                <CardContent>
                  <Typography sx={{ color: "#facc15", fontWeight: "bold" }}>
                    📊 System Overview
                  </Typography>
                  <Divider sx={{ my: 2, background: "#1e293b" }} />

                  <Grid container textAlign="center">
                    <Grid item xs={4}>
                      <Typography fontSize={26}>🚨</Typography>
                      <Typography sx={{ color: "#cbd5e1" }}>Fast</Typography>
                    </Grid>
                    <Grid item xs={4}>
                      <Typography fontSize={26}>👮</Typography>
                      <Typography sx={{ color: "#cbd5e1" }}>Police</Typography>
                    </Grid>
                    <Grid item xs={4}>
                      <Typography fontSize={26}>📍</Typography>
                      <Typography sx={{ color: "#cbd5e1" }}>Track</Typography>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>

        <Box mt={4}>
          <Card sx={{ background: "#000000", border: "1px solid #1e293b" }}>
            <CardContent>
              <Typography sx={{ color: "#60a5fa", fontWeight: "bold" }}>
                🌐 Why Citizens Trust This System
              </Typography>
              <Typography sx={{ color: "#cbd5e1", mt: 1 }}>
                • Encrypted reporting • Anonymous mode • Verified police access •
                Real-time updates
              </Typography>
            </CardContent>
          </Card>
        </Box>

        <Box mt={3}>
          <Card sx={{ background: "#000000", border: "1px solid #1e293b" }}>
            <CardContent>
              <Typography
                textAlign="center"
                sx={{ color: "#f43f5e", fontWeight: "bold" }}
              >
                🚨 Reportable Crime Types
              </Typography>

              <Typography
                textAlign="center"
                sx={{ color: "#94a3b8", mt: 1, mb: 3 }}
              >
                All reports are encrypted and handled with strict confidentiality
              </Typography>

              <Grid container spacing={2}>
                {[
                  "Theft",
                  "Robbery",
                  "Cyber Crime",
                  "Fraud",
                  "Assault",
                  "Harassment",
                  "Missing Person",
                  "Drug Activity",
                  "Suspicious Activity",
                  "Vandalism",
                  "Traffic Violation",
                ].map((item, i) => (
                  <Grid item xs={6} md={3} key={i}>
                    <Card
                      sx={{
                        background: "#020617",
                        border: "1px solid #1e293b",
                        textAlign: "center",
                        p: 1,
                      }}
                    >
                      <Typography sx={{ color: "#e2e8f0", fontSize: 14 }}>
                        {item}
                      </Typography>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </>
  );
};

export default CitizenPage;