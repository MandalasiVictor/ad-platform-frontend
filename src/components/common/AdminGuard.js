import React from 'react';
import { Navigate } from 'react-router-dom';
import { authService } from '../../services/authService';

const AdminGuard = ({ children }) => {
  const user = authService.getCurrentUser();
  if (user.role !== 'ADMIN') {
    return <Navigate to="/" />;
  }
  return children;
};

export default AdminGuard;