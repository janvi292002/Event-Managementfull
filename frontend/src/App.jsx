import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './contexts/AuthContext';

// Pages
import Dashboard from './pages/Dashboard';
import UserManager from './pages/UserManager';
import EventManager from './pages/EventManager';
import VolunteerView from './pages/VolunteerView';
import ScanPage from './pages/ScanPage';
import RolePages from './pages/RolePages';
import QRGenerator from './pages/QRGenerator';
import Register from './pages/Register';
import Login from './pages/Login';
import CreateAction from './pages/CreateAction';
import AddVolunteer from './pages/AddVolunteer';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />

            <Route
              path="events"
              element={
                <ProtectedRoute roles={["admin", "manager"]}>
                  <EventManager />
                </ProtectedRoute>
              }
            />

            <Route
              path="volunteers"
              element={
                <ProtectedRoute roles={["admin", "manager"]}>
                  <VolunteerView />
                </ProtectedRoute>
              }
            />

            <Route
              path="create-action"
              element={
                <ProtectedRoute roles={['admin', 'manager']}>
                  <CreateAction />
                </ProtectedRoute>
              }
            />

            <Route
              path='add-volunteer'
              element={
                <ProtectedRoute roles={['admin', 'manager']}>
                  <AddVolunteer />
                </ProtectedRoute>
              }
            />

            <Route
              path='view-report'
              element={
                <ProtectedRoute roles={['admin', 'manager']}>
                  <AddVolunteer />
                </ProtectedRoute>
              }
            />

            <Route
              path="scan"
              element={
                <ProtectedRoute roles={["admin", "manager"]}>
                  <ScanPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="users"
              element={
                <ProtectedRoute roles={["admin", "manager"]}>
                  <UserManager />
                </ProtectedRoute>
              }
            />

            <Route
              path="roles"
              element={
                <ProtectedRoute roles={["admin", "manager"]}>
                  <RolePages />
                </ProtectedRoute>
              }
            />

            <Route
              path="qr-generator"
              element={
                <ProtectedRoute roles={["admin"]}>
                  <QRGenerator />
                </ProtectedRoute>
              }
            />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
