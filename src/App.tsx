import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import Navbar from "./components/Layout/Navbar";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import AdminDashboard from "./pages/AdminDashboard";
import LoadingSpinner from "./components/UI/LoadingSpinner";
import api from "./api/axiosConfig"; // ✅ Backend connection

// 🔒 Protected Route for authenticated users
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return user ? <>{children}</> : <Navigate to="/login" />;
};

// 🔐 Admin-only route
const AdminRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return user && user.role === "admin" ? <>{children}</> : <Navigate to="/login" />;
};

// 🌍 App content & routes
const AppContent: React.FC = () => {
  const [backendMessage, setBackendMessage] = useState<string>("Checking backend...");
  const [backendError, setBackendError] = useState<boolean>(false);

  // ✅ Test backend connection on load
  useEffect(() => {
    const checkBackend = async () => {
      try {
        const res = await api.get("/test"); // calls http://localhost:3000/api/test
        setBackendMessage(res.data.message);
        setBackendError(false);
      } catch (err) {
        console.error("Backend connection failed:", err);
        setBackendMessage("Backend not reachable ❌");
        setBackendError(true);
      }
    };
    checkBackend();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* 🌐 Backend status bar */}
      <div
        className={`w-full p-2 text-center text-white font-bold fixed top-0 left-0 z-50`}
        style={{ backgroundColor: backendError ? "#dc2626" : "#16a34a" }}
      >
        {backendMessage}
      </div>

      <Navbar />

      {/* Add top padding so content is not hidden under fixed status bar */}
      <div className="pt-10">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <div className="min-h-screen flex items-center justify-center">
                  <div className="text-center">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                      User Dashboard
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                      Coming Soon - View your access history and profile
                    </p>
                  </div>
                </div>
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <div className="min-h-screen flex items-center justify-center">
                  <div className="text-center">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                      User Profile
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                      Coming Soon - Manage your profile and settings
                    </p>
                  </div>
                </div>
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </div>
  );
};

// 🌈 App Root Wrapper
function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <AppContent />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
