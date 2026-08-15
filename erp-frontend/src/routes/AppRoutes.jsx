import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import DashboardPage from '../pages/dashboard/DashboardPage.jsx';
import CustomerPage from '../pages/customers/CustomerPage.jsx';

export default function AppRoutes() {
  return (
    <Router>
      <Routes>
        {/* Automatically send users to the dashboard path */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        
        {/* Our ERP Pages */}
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/customers" element={<CustomerPage />} />
      </Routes>
    </Router>
  );
}