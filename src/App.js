import React from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";

import LoginSignup from "./Components/Login/LoginSignup";
import CitizenPage from "./Components/Citizen/CitizenPage";
import CrimeReportForm from "./Components/Citizen/CrimeReportingForm";
import AdminHome from "./Components/admin/AdminHome";
import MyReports from "./Components/Citizen/MyReports";
import PoliceDashboard from "./Components/lawenf/PoliceDashboard";
import UserProfile from "./Components/Common/UserProfile";
import Settings from "./Components/Common/Settings";

function App() {
  return (
    <Routes>

      <Route path="/" element={<LoginSignup />} />

      <Route path="/citizen" element={<CitizenPage />} />
      <Route path="/admin" element={<AdminHome />} />
      <Route path="/report" element={<CrimeReportForm />} />
      <Route path="/my-reports" element={<MyReports />} />

      {/* ✅ ONLY POLICE ROUTE */}
      <Route path="/police" element={<PoliceDashboard />} />

      <Route path="/profile" element={<UserProfile />} />
      <Route path="/settings" element={<Settings />} />

    </Routes>
  );
}

export default App;