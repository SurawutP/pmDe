import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Login from './page/login';
import Map from './page/map';
import UserMap from './components/UserMap'; // ยืนยันพาธนี้ถูกต้อง
import authService from './services/authService';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const authStatus = authService.isAuthenticated();
        console.log("Auth status:", authStatus);
        if (authStatus) {
          setIsLoggedIn(true);
        }
      } catch (error) {
        console.error("Auth check error:", error);
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  const handleLogin = (status) => {
    setIsLoggedIn(status);
  };

  const handleLogout = () => {
    authService.logout();
    setIsLoggedIn(false);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div>Loading...</div>
      </div>
    );
  }

  return (
    <Router>
      <div>
        <Routes>
          <Route 
            path="/login" 
            element={
              isLoggedIn ? <Navigate to="/map" replace /> : <Login onLogin={handleLogin} />
            } 
          />
          <Route 
            path="/map" 
            element={
              isLoggedIn ? <Map onLogout={handleLogout} /> : <UserMap />
            } 
          />
          <Route 
            path="/user" 
            element={<UserMap />}
          />
          <Route 
            path="/usermap" 
            element={<UserMap />}  // เพิ่ม Route นี้
          />
          <Route 
            path="/" 
            element={
              isLoggedIn ? <Navigate to="/map" replace /> : <Login onLogin={handleLogin} />
            } 
          />
        </Routes>
        <ToastContainer position="top-right" autoClose={3000} />
      </div>
    </Router>
  );
}

export default App;