import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Layout } from './components/Layout';
import { LoginPage } from './pages/LoginPage';
import { SignUpPage } from './pages/SignUpPage';
import { DashboardPage } from './pages/DashboardPage';
import { NoticesArchivePage } from './pages/NoticesArchivePage';
import { NoticeDetailsPage } from './pages/NoticeDetailsPage';
import { CalendarPage } from './pages/CalendarPage';
import { SavedNoticesPage } from './pages/SavedNoticesPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

const ProtectedLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ProtectedRoute>
    <Layout>{children}</Layout>
  </ProtectedRoute>
);

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <Routes>
            {/* Public Clerk Auth Routes */}
            <Route path="/login/*" element={<LoginPage />} />
            <Route path="/signup/*" element={<SignUpPage />} />

            {/* Protected InfoClick Application Routes */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedLayout>
                  <DashboardPage />
                </ProtectedLayout>
              }
            />
            <Route
              path="/notices"
              element={
                <ProtectedLayout>
                  <NoticesArchivePage />
                </ProtectedLayout>
              }
            />
            <Route
              path="/notices/:id"
              element={
                <ProtectedLayout>
                  <NoticeDetailsPage />
                </ProtectedLayout>
              }
            />
            <Route
              path="/calendar"
              element={
                <ProtectedLayout>
                  <CalendarPage />
                </ProtectedLayout>
              }
            />
            <Route
              path="/saved"
              element={
                <ProtectedLayout>
                  <SavedNoticesPage />
                </ProtectedLayout>
              }
            />
            <Route
              path="/admin"
              element={
                <ProtectedLayout>
                  <AdminDashboardPage />
                </ProtectedLayout>
              }
            />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </BrowserRouter>
      </AppProvider>
    </AuthProvider>
  );
};

export default App;
