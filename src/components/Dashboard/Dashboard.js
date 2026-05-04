import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { authService } from '../../services/authService';

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const user = authService.getCurrentUser();

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await api.get('/dashboard');
      setDashboardData(response.data);
    } catch (error) {
      console.error('Failed to fetch dashboard', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-700">Welcome, {user.username}</span>
            {user.role === 'ADMIN' && (
              <button
                onClick={() => navigate('/admin')}
                className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700"
              >
                Admin Panel
              </button>
            )}
            <button
              onClick={() => navigate('/profile')}
              className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700"
            >
              Profile
            </button>
            <button
              onClick={() => navigate('/create-ad')}
              className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700"
            >
              Create Ad
            </button>
            <button
              onClick={() => navigate('/my-ads')}
              className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700"
            >
              My Ads
            </button>
            <button
              onClick={() => navigate('/packages')}
              className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700"
            >
              Packages
            </button>
            <button
              onClick={handleLogout}
              className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white border border-gray-200 rounded-lg">
              <div className="p-5">
                <p className="text-sm font-medium text-gray-500">Total Ads</p>
                <p className="mt-2 text-2xl font-bold text-gray-900">{dashboardData.totalAds}</p>
              </div>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg">
              <div className="p-5">
                <p className="text-sm font-medium text-gray-500">Active Campaigns</p>
                <p className="mt-2 text-2xl font-bold text-gray-900">{dashboardData.activeCampaigns}</p>
              </div>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg">
              <div className="p-5">
                <p className="text-sm font-medium text-gray-500">Expired Campaigns</p>
                <p className="mt-2 text-2xl font-bold text-gray-900">{dashboardData.expiredCampaigns}</p>
              </div>
            </div>
            {dashboardData.adCountsByStatus && Object.entries(dashboardData.adCountsByStatus).map(([status, count]) => (
              <div key={status} className="bg-white border border-gray-200 rounded-lg">
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-gray-800 rounded-md flex items-center justify-center">
                        <span className="text-white text-sm font-medium">{status[0]}</span>
                      </div>
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">
                          {status} Ads
                        </dt>
                        <dd className="text-lg font-medium text-gray-900">
                          {count}
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white border border-gray-200 rounded-lg mb-8">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                Package Usage
              </h3>
              <p className="mb-3 text-sm text-gray-600">
                Current package: {dashboardData.currentPackageName || 'No package selected'}
              </p>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div
                  className="bg-gray-800 h-4 rounded-full"
                  style={{ width: `${dashboardData.packageUsagePercentage}%` }}
                ></div>
              </div>
              <p className="mt-2 text-sm text-gray-600">
                {dashboardData.packageUsagePercentage.toFixed(1)}% of your ad limit used
              </p>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                Recent Activity
              </h3>
              <ul className="divide-y divide-gray-200">
                {dashboardData.recentActivity.map((activity, index) => (
                  <li key={index} className="py-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {activity.description}
                        </p>
                        <p className="text-sm text-gray-500 truncate">
                          {activity.timestamp}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
