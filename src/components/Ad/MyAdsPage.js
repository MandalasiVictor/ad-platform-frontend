import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { authService } from '../../services/authService';

const MyAdsPage = () => {
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchAds();
  }, []);

  const fetchAds = async () => {
    try {
      const response = await api.get('/ads');
      if (Array.isArray(response.data)) {
        setAds(response.data);
        setErrorMessage('');
      } else {
        setAds([]);
        setErrorMessage(response.data?.message || 'Unexpected ads response from server.');
      }
    } catch (error) {
      console.error('Failed to fetch ads', error);
      setAds([]);
      if (error.response?.status === 401) {
        authService.logout();
        navigate('/login');
        return;
      }

      setErrorMessage(error.response?.data?.message || 'Failed to fetch ads.');
    } finally {
      setLoading(false);
    }
  };

  const handleActivate = async (adId) => {
    try {
      await api.post(`/ads/${adId}/activate`);
      fetchAds(); // Refresh
    } catch (error) {
      console.error('Failed to activate ad', error);
    }
  };

  const handlePause = async (adId) => {
    try {
      await api.post(`/ads/${adId}/pause`);
      fetchAds(); // Refresh
    } catch (error) {
      console.error('Failed to pause ad', error);
    }
  };

  const handleSubmit = async (adId) => {
    try {
      await api.post(`/ads/${adId}/submit`);
      fetchAds(); // Refresh
    } catch (error) {
      console.error('Failed to submit ad', error);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-900">My Ads</h1>
            <div className="flex space-x-4">
              <button
                onClick={() => navigate('/create-ad')}
                className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700"
              >
                Create New Ad
              </button>
              <button
                onClick={() => navigate('/')}
                className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="bg-white border border-gray-200 rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                Your Advertisements
              </h3>
              {errorMessage && (
                <div className="mb-4 rounded border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {errorMessage}
                </div>
              )}
              {ads.length === 0 ? (
                <p className="text-gray-500">No ads created yet.</p>
              ) : (
                <ul className="divide-y divide-gray-200">
                  {ads.map(ad => (
                    <li key={ad.id} className="py-4">
                      <div className="flex items-center justify-between">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {ad.title}
                          </p>
                          <p className="text-sm text-gray-500 truncate">
                            {ad.width}x{ad.height} - {ad.channelName} - Status: {ad.status}
                          </p>
                          <p className="text-sm text-gray-500">{ad.description}</p>
                          {ad.startDate && (
                            <p className="text-sm text-gray-500">
                              {ad.startDate} to {ad.endDate}
                            </p>
                          )}
                        </div>
                        <div className="flex space-x-2">
                          {ad.status === 'DRAFT' && (
                            <button
                              onClick={() => handleSubmit(ad.id)}
                              className="bg-gray-800 text-white px-3 py-1 rounded text-sm hover:bg-gray-700"
                            >
                              Submit
                            </button>
                          )}
                          {ad.status === 'APPROVED' && (
                            <button
                              onClick={() => handlePause(ad.id)}
                              className="bg-gray-800 text-white px-3 py-1 rounded text-sm hover:bg-gray-700"
                            >
                              Pause
                            </button>
                          )}
                          {ad.status === 'DRAFT' && (
                            <button
                              onClick={() => handleActivate(ad.id)}
                              className="bg-gray-800 text-white px-3 py-1 rounded text-sm hover:bg-gray-700"
                            >
                              Activate
                            </button>
                          )}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MyAdsPage;
