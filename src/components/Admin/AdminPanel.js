import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

const AdminPanel = () => {
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchOverview();
  }, []);

  const fetchOverview = async () => {
    try {
      const response = await api.get('/admin/overview');
      setOverview(response.data);
      setErrorMessage('');
    } catch (error) {
      console.error('Failed to fetch admin overview', error);
      setErrorMessage(error.response?.data?.message || 'Failed to fetch admin overview.');
    } finally {
      setLoading(false); 
    }
  };

  const handleApprove = async (adId) => {
    try {
      await api.post(`/admin/ads/${adId}/approve`);
      fetchOverview();
    } catch (error) {
      console.error('Failed to approve ad', error);
    }
  };

  const handleReject = async (adId) => {
    try {
      await api.post(`/admin/ads/${adId}/reject`);
      fetchOverview();
    } catch (error) {
      console.error('Failed to reject ad', error);
    }
  };

  if (loading) return <div>Loading...</div>;
  const pendingAds = overview?.campaigns?.filter(ad => ad.status === 'PENDING') || [];

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
            <button
              onClick={() => navigate('/')}
              className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {errorMessage && (
            <div className="mb-4 rounded border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {errorMessage}
            </div>
          )}
          {overview && (
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
              <div className="bg-white border border-gray-200 rounded-lg p-4"><p className="text-sm text-gray-500">Users</p><p className="text-2xl font-bold">{overview.totalUsers}</p></div>
              <div className="bg-white border border-gray-200 rounded-lg p-4"><p className="text-sm text-gray-500">Packages</p><p className="text-2xl font-bold">{overview.totalPackages}</p></div>
              <div className="bg-white border border-gray-200 rounded-lg p-4"><p className="text-sm text-gray-500">Campaigns</p><p className="text-2xl font-bold">{overview.totalCampaigns}</p></div>
              <div className="bg-white border border-gray-200 rounded-lg p-4"><p className="text-sm text-gray-500">Pending</p><p className="text-2xl font-bold">{overview.pendingCampaigns}</p></div>
              <div className="bg-white border border-gray-200 rounded-lg p-4"><p className="text-sm text-gray-500">Approved</p><p className="text-2xl font-bold">{overview.approvedCampaigns}</p></div>
            </div>
          )}

          <div className="bg-white border border-gray-200 rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                Pending Ads for Approval
              </h3>
              {pendingAds.length === 0 ? (
                <p className="text-gray-500">No pending ads</p>
              ) : (
                <ul className="divide-y divide-gray-200">
                  {pendingAds.map(ad => (
                    <li key={ad.id} className="py-4">
                      <div className="flex items-center justify-between">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {ad.title}
                          </p>
                          <p className="text-sm text-gray-500 truncate">{ad.description}</p>
                          <p className="text-sm text-gray-500 truncate">
                            {ad.width}x{ad.height} - {ad.channelName} - {ad.ownerUsername}
                          </p>
                        </div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleApprove(ad.id)}
                            className="bg-gray-800 text-white px-3 py-1 rounded text-sm hover:bg-gray-700"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleReject(ad.id)}
                            className="bg-gray-800 text-white px-3 py-1 rounded text-sm hover:bg-gray-700"
                          >
                            Reject
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {overview && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Users</h3>
                <ul className="divide-y divide-gray-200">
                  {overview.users.map(user => (
                    <li key={user.id} className="py-3">
                      <p className="font-medium text-gray-900">{user.username}</p>
                      <p className="text-sm text-gray-500">{user.email} • {user.role}</p>
                      <p className="text-sm text-gray-500">Package: {user.currentPackageName || 'None'}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Packages</h3>
                <ul className="divide-y divide-gray-200">
                  {overview.packages.map(pkg => (
                    <li key={pkg.id} className="py-3">
                      <p className="font-medium text-gray-900">{pkg.name}</p>
                      <p className="text-sm text-gray-500">{pkg.description}</p>
                      <p className="text-sm text-gray-500">
                        ${pkg.price} • Limit: {pkg.adLimit} • Channels: {pkg.supportedChannels.join(', ')}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminPanel;
