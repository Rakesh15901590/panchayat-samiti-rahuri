/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAppStore } from './store/appStore';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import JanSuvidha from './components/JanSuvidha';
import NagariSuvidha from './components/NagariSuvidha';
import ThakareYojana from './components/ThakareYojana';
import Cashbook from './components/Cashbook';
import GramPanchayats from './components/GramPanchayats';
import AdminPanel from './components/AdminPanel';
import Reports from './components/Reports';
import AuditLogs from './components/AuditLogs';
import CitizenView from './components/CitizenView';
import Login from './components/Login';

export default function App() {
  const { user } = useAppStore();

  if (!user) {
    return <Login />;
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="jan-suvidha" element={<JanSuvidha />} />
          <Route path="nagari-suvidha" element={<NagariSuvidha />} />
          <Route path="thakare-yojana" element={<ThakareYojana />} />
          <Route path="cashbook" element={<Cashbook />} />
          <Route path="gps" element={<GramPanchayats />} />
          <Route path="admin" element={<AdminPanel />} />
          <Route path="reports" element={<Reports />} />
          <Route path="audit-logs" element={<AuditLogs />} />
          <Route path="citizen-view" element={<CitizenView />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Router>
  );
}
