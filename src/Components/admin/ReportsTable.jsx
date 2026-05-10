import { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Select,
  MenuItem,
  Typography,
} from "@mui/material";

const ReportsTable = () => {
  const [reports, setReports] = useState([]);

  const fetchReports = async () => {
    try {
      const res = await fetch("http://localhost:8080/reports");
      const data = await res.json();
      setReports(data || []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchReports();

    // ✅ LIVE AUTO REFRESH
    const interval = setInterval(fetchReports, 3000);
    return () => clearInterval(interval);
  }, []);

  const updateStatus = async (id, status) => {
    await fetch(`http://localhost:8080/report/status/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    fetchReports();
  };

  return (
    <TableContainer component={Paper}>
      <Typography p={2} variant="h6">
        Reports Management
      </Typography>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Title</TableCell>
            <TableCell>Type</TableCell>
            <TableCell>Location</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Update</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {reports.map((r) => (
            <TableRow key={r._id}>
              <TableCell>{r.title}</TableCell>
              <TableCell>{r.type}</TableCell>
              <TableCell>{r.location}</TableCell>
              <TableCell>{r.status}</TableCell>

              <TableCell>
                <Select
                  value={r.status}
                  onChange={(e) => updateStatus(r._id, e.target.value)}
                  size="small"
                >
                  <MenuItem value="Pending">Pending</MenuItem>
                  <MenuItem value="In Progress">In Progress</MenuItem>
                  <MenuItem value="Resolved">Resolved</MenuItem>
                </Select>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default ReportsTable;