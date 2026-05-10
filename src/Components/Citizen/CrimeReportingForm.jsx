import React, { useState, useEffect } from "react";
import {
  Box,
  Grid,
  TextField,
  Button,
  Typography,
  MenuItem,
} from "@mui/material";
import { ReportProblem, UploadFile } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
} from "react-leaflet";
import { OpenStreetMapProvider, GeoSearchControl } from "leaflet-geosearch";
import "leaflet/dist/leaflet.css";
import "leaflet-geosearch/dist/geosearch.css";
import L from "leaflet";

// FIX MARKER ICON
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.3/dist/images/marker-shadow.png",
});

// SEARCH FIELD
const SearchField = ({ setSelectedLocation, setFormData }) => {
  const map = useMapEvents({});

  useEffect(() => {
    const provider = new OpenStreetMapProvider({
      params: {
        "accept-language": "en",
        countrycodes: "in",
      },
    });

    const searchControl = new GeoSearchControl({
      provider,
      style: "bar",
      showMarker: false,
      showPopup: false,
    });

    map.addControl(searchControl);

    map.on("geosearch/showlocation", (result) => {
      const { x, y, label } = result.location;

      setSelectedLocation({
        lat: y,
        lng: x,
        address: label,
      });

      setFormData((prev) => ({
        ...prev,
        location: label,
      }));

      map.setView([y, x], 15);
    });

    return () => map.removeControl(searchControl);
  }, [map, setSelectedLocation, setFormData]);

  return null;
};

// CLICK HANDLER
const ClickHandler = ({ setSelectedLocation, setFormData }) => {
  useMapEvents({
    click: async (e) => {
      const { lat, lng } = e.latlng;

      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&accept-language=en`
        );

        const data = await res.json();

        setSelectedLocation({
          lat,
          lng,
          address: data.display_name,
        });

        setFormData((prev) => ({
          ...prev,
          location: data.display_name,
        }));
      } catch (err) {
        console.log(err);
      }
    },
  });

  return null;
};

const CrimeReportingForm = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    type: "",
    location: "",
    datetime: "",
    file: null,
  });

  const [selectedLocation, setSelectedLocation] = useState(null);
  const [position, setPosition] = useState([12.9716, 77.5946]);
  const [fileName, setFileName] = useState("");

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => setPosition([pos.coords.latitude, pos.coords.longitude]),
      () => {}
    );
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) return alert("Login required ❌");

    try {
      const data = new FormData();

      Object.keys(formData).forEach((key) => {
        if (formData[key]) data.append(key, formData[key]);
      });

      data.append("userId", user.userId);

      if (selectedLocation) {
        data.append("lat", selectedLocation.lat);
        data.append("lng", selectedLocation.lng);
      }

      const res = await fetch("http://localhost:8080/report", {
        method: "POST",
        body: data,
      });

      if (!res.ok) throw new Error();

      alert("Report Submitted Successfully ✅");
      navigate("/citizen");
    } catch {
      alert("Submission Failed ❌");
    }
  };

  return (
    <Box sx={{ height: "100vh", display: "flex", bgcolor: "#000" }}>
      {/* LEFT FORM */}
      <Box
        sx={{
          width: "35%",
          p: 4,
          overflow: "auto",
          background:
            "linear-gradient(180deg, #0f172a 0%, #020617 100%)",
          color: "#fff",
          borderRight: "1px solid #1e293b",
        }}
      >
        <Typography
          variant="h5"
          mb={3}
          sx={{ display: "flex", alignItems: "center", gap: 1 }}
        >
          <ReportProblem color="error" />
          Report Crime
        </Typography>

        <Grid container spacing={2}>
          {/* TITLE */}
          <Grid item xs={12}>
            <TextField
              label="Title"
              fullWidth
              InputLabelProps={{ style: { color: "#94a3b8" } }}
              InputProps={{ style: { color: "#fff" } }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { borderColor: "#334155" },
                },
              }}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
            />
          </Grid>

          {/* DESCRIPTION */}
          <Grid item xs={12}>
            <TextField
              label="Description"
              fullWidth
              multiline
              rows={4}
              InputLabelProps={{ style: { color: "#94a3b8" } }}
              InputProps={{ style: { color: "#fff" } }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { borderColor: "#334155" },
                },
              }}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            />
          </Grid>

          {/* CRIME TYPE */}
          <Grid item xs={12}>
            <TextField
              select
              label="Crime Type"
              fullWidth
              value={formData.type}
              InputLabelProps={{ style: { color: "#94a3b8" } }}
              InputProps={{ style: { color: "#fff" } }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  color: "#fff",
                  backgroundColor: "#0b1220",
                  "& fieldset": { borderColor: "#334155" },
                  "&:hover fieldset": { borderColor: "#64748b" },
                },
                "& .MuiSelect-icon": {
                  color: "#fff",
                },
              }}
              onChange={(e) =>
                setFormData({ ...formData, type: e.target.value })
              }
            >
              <MenuItem value="Theft">Theft</MenuItem>
              <MenuItem value="Cyber Crime">Cyber Crime</MenuItem>
              <MenuItem value="Fraud">Fraud</MenuItem>
              <MenuItem value="Assault">Assault</MenuItem>
              <MenuItem value="Harassment">Harassment</MenuItem>
              <MenuItem value="Missing Person">Missing Person</MenuItem>
              <MenuItem value="Drug Activity">Drug Activity</MenuItem>
              <MenuItem value="Suspicious Activity">
                Suspicious Activity
              </MenuItem>
              <MenuItem value="Vandalism">Vandalism</MenuItem>
              <MenuItem value="Traffic Violation">
                Traffic Violation
              </MenuItem>
              <MenuItem value="Other">Other</MenuItem>
            </TextField>
          </Grid>

          {/* LOCATION */}
          <Grid item xs={12}>
            <TextField
              label="Location"
              fullWidth
              value={formData.location}
              InputLabelProps={{ style: { color: "#94a3b8" } }}
              InputProps={{ style: { color: "#fff" } }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { borderColor: "#334155" },
                },
              }}
            />
          </Grid>

          {/* DATE */}
          <Grid item xs={12}>
            <TextField
              type="datetime-local"
              fullWidth
              InputProps={{
                style: {
                  color: "#fff",
                  fontSize: "1rem",
                  letterSpacing: "2px",
                },
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { borderColor: "#334155" },
                },
                "& input::-webkit-calendar-picker-indicator": {
                  filter: "invert(1)",
                  cursor: "pointer",
                },
              }}
              onChange={(e) =>
                setFormData({ ...formData, datetime: e.target.value })
              }
            />
          </Grid>

          {/* FILE PICKER */}
          <Grid item xs={12}>
            <Typography sx={{ mb: 1, color: "#cbd5e1", fontSize: "0.9rem" }}>
              Upload Evidence
            </Typography>

            <Button
              variant="outlined"
              component="label"
              startIcon={<UploadFile />}
              fullWidth
              sx={{
                borderColor: "#334155",
                color: "#fff",
                py: 1.5,
                justifyContent: "flex-start",
                "&:hover": {
                  borderColor: "#64748b",
                  background: "#0b1220",
                },
              }}
            >
              Choose File
              <input
                hidden
                type="file"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    setFormData({ ...formData, file });
                    setFileName(file.name);
                  }
                }}
              />
            </Button>

            {fileName && (
              <Typography
                sx={{
                  mt: 1,
                  fontSize: "0.8rem",
                  color: "#22c55e",
                }}
              >
                📄 {fileName}
              </Typography>
            )}
          </Grid>

          {/* SUBMIT */}
          <Grid item xs={12}>
            <Button
              variant="contained"
              fullWidth
              onClick={handleSubmit}
              sx={{
                py: 1.5,
                fontWeight: "bold",
                background: "#dc2626",
              }}
            >
              SUBMIT REPORT
            </Button>
          </Grid>
        </Grid>
      </Box>

      {/* MAP */}
      <Box sx={{ width: "65%" }}>
        <MapContainer
          center={position}
          zoom={13}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          <SearchField
            setSelectedLocation={setSelectedLocation}
            setFormData={setFormData}
          />

          <ClickHandler
            setSelectedLocation={setSelectedLocation}
            setFormData={setFormData}
          />

          {selectedLocation && (
            <Marker position={[selectedLocation.lat, selectedLocation.lng]}>
              <Popup>{selectedLocation.address}</Popup>
            </Marker>
          )}
        </MapContainer>
      </Box>
    </Box>
  );
};

export default CrimeReportingForm;