import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import MyLeavesPage from './pages/MyLeavesPage';
import AdminLeavesPage from './pages/AdminLeavesPage';
import LoginPage from './pages/LoginPage';
import { useAuth } from './state/AuthContext';

function PrivateRoute({ children, requireAdmin = false }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (requireAdmin && user.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/"
        element={(
          <PrivateRoute>
            <Layout />
          </PrivateRoute>
        )}
      >
        <Route index element={<MyLeavesPage />} />
        <Route
          path="admin"
          element={(
            <PrivateRoute requireAdmin>
              <AdminLeavesPage />
            </PrivateRoute>
          )}
        />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
