import { useState, useEffect } from "react";
import ResponsiveNavbar from "../responsiveNavBar";
import AdminPanel from "./AdminPanel";
import CreateUserForm from "./CreateUserForm";
import RoleManagement from "./RoleManagement";

import bgImage from "../../assets/AdminImage2.png";

import {
  Box,
  Button,
  Grid,
  Card,
  CardContent,
  Typography,
} from "@mui/material";

const AdminHome = () => {
  const [selected, setSelected] = useState(null);

  const [stats, setStats] = useState({
    users: 0,
    police: 0,
    reports: 0,
  });

  const fetchStats = async () => {
    try {
      const [reportsRes, usersRes] = await Promise.all([
        fetch("http://localhost:8080/reports"),
        fetch("http://localhost:8080/users"),
      ]);

      const reports = await reportsRes.json();
      const users = await usersRes.json();

      const policeCount = users.filter((u) => u.role === "police").length;
      const citizenCount = users.filter((u) => u.role === "citizen").length;

      setStats({
        users: citizenCount,
        police: policeCount,
        reports: reports.length,
      });
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <ResponsiveNavbar />

      {/* FULL BACKGROUND */}
      <Box
        sx={{
          minHeight: "100vh",
          backgroundImage: `url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* FULLY TRANSPARENT CONTENT */}
        <Box p={3} sx={{ backgroundColor: "transparent" }}>

          {/* ACTION BUTTONS */}
          <Grid container spacing={2} justifyContent="center" mb={3}>
            <Grid item>
              <Button
                variant="contained"
                sx={{ backgroundColor: "#2563eb" }}
                onClick={() => setSelected("role")}
              >
                ROLE MANAGEMENT
              </Button>
            </Grid>

            <Grid item>
              <Button
                variant="contained"
                sx={{ backgroundColor: "#16a34a" }}
                onClick={() => setSelected("reports")}
              >
                REPORT MANAGEMENT
              </Button>
            </Grid>

            <Grid item>
              <Button
                variant="contained"
                sx={{ backgroundColor: "#dc2626" }}
                onClick={() => setSelected("create")}
              >
                CREATE USER
              </Button>
            </Grid>
          </Grid>

          {/* STATS */}
          <Grid container spacing={3} mb={4} justifyContent="center">
            <Grid item xs={12} md={3}>
              <Card sx={{ backgroundColor: "rgba(15,23,42,0.6)", backdropFilter: "blur(6px)" }}>
                <CardContent>
                  <Typography color="gray">Citizen Users</Typography>
                  <Typography variant="h4" color="deepskyblue">
                    {stats.users}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={3}>
              <Card sx={{ backgroundColor: "rgba(15,23,42,0.6)", backdropFilter: "blur(6px)" }}>
                <CardContent>
                  <Typography color="gray">Police Users</Typography>
                  <Typography variant="h4" color="lightgreen">
                    {stats.police}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={3}>
              <Card sx={{ backgroundColor: "rgba(15,23,42,0.6)", backdropFilter: "blur(6px)" }}>
                <CardContent>
                  <Typography color="gray">Total Reports</Typography>
                  <Typography variant="h4" color="salmon">
                    {stats.reports}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* DYNAMIC CONTENT */}
          <Box mt={4}>
            {selected === "role" && <RoleManagement />}
            {selected === "reports" && <AdminPanel />}
            {selected === "create" && <CreateUserForm />}

            {!selected && (
              <Box textAlign="center" color="white" mt={5}>
                Select an option above to continue
              </Box>
            )}
          </Box>

        </Box>
      </Box>
    </>
  );
};

export default AdminHome;