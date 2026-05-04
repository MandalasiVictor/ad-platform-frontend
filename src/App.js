import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginForm from './components/Auth/LoginForm';
import RegisterForm from './components/Auth/RegisterForm';
import Dashboard from './components/Dashboard/Dashboard';
import CreateAdPage from './components/Ad/CreateAdPage';
import MyAdsPage from './components/Ad/MyAdsPage';
import PackagesPage from './components/Packages/PackagesPage';
import AdminPanel from './components/Admin/AdminPanel';
import ProfilePage from './components/Profile/ProfilePage';
import ProtectedRoute from './components/common/ProtectedRoute';
import AdminGuard from './components/common/AdminGuard';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/login" element={<LoginForm />} />
          <Route path="/register" element={<RegisterForm />} />
          <Route path="/" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/create-ad" element={
            <ProtectedRoute>
              <CreateAdPage />
            </ProtectedRoute>
          } />
          <Route path="/my-ads" element={
            <ProtectedRoute>
              <MyAdsPage />
            </ProtectedRoute>
          } />
          <Route path="/packages" element={
            <ProtectedRoute>
              <PackagesPage />
            </ProtectedRoute>
          } />
          <Route path="/profile" element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          } />
          <Route path="/admin" element={
            <ProtectedRoute>
              <AdminGuard>
                <AdminPanel />
              </AdminGuard>
            </ProtectedRoute>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
