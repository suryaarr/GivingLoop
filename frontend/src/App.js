import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import DonorDashboard from "./pages/DonorDashboard";
import BeneficiaryDashboard from "./pages/BeneficiaryDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import AddItem from "./pages/AddItem";

function AppRoutes() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const handleAuthSuccess = (user, token) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("role", user.role);
    setUser(user);

    if (user.role === "admin") navigate("/admin");
    if (user.role === "donor") navigate("/donor");
    if (user.role === "beneficiary") navigate("/beneficiary");
  };

  return (
    <Routes>
      <Route path="/login" element={<Login onAuthSuccess={handleAuthSuccess} />} />
      <Route path="/register" element={<Register />} />

      <Route path="/admin" element={<AdminDashboard user={user} />} />
      <Route path="/donor" element={<DonorDashboard user={user} />} />
      <Route path="/beneficiary" element={<BeneficiaryDashboard user={user} />} />
      <Route path="/add-item" element={<AddItem />} />

      <Route path="/" element={<Login onAuthSuccess={handleAuthSuccess}/>}/>
    </Routes>
  );
}

export default function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}
