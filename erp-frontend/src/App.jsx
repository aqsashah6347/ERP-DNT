import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import DashboardPage from './pages/dashboard/DashboardPage';
import CustomerPage from './pages/customers/CustomerPage';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          {/* Default Route redirection */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          
          {/* Application Core Modular Routes */}
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/customers" element={<CustomerPage />} />
          
          {/* Catch-all fallback */}
          <Route path="*" element={<div style={{ padding: '32px' }}>404 - Page Matrix Not Found</div>} />
        </Routes>
      </Layout>
    </Router>
  );
}