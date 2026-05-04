import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

const PackagesPage = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {
      const response = await api.get('/packages');
      setPackages(Array.isArray(response.data) ? response.data : []);
      setErrorMessage('');
    } catch (error) {
      console.error('Failed to fetch packages', error);
      setPackages([]);
      setErrorMessage(error.response?.data?.message || 'Failed to fetch packages.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubscribe = async (packageId) => {
    try {
      await api.post(`/packages/subscribe/${packageId}`);
      alert('Subscribed successfully!');
      navigate('/');
    } catch (error) {
      console.error('Failed to subscribe', error);
      alert('Subscription failed');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-900">Subscription Packages</h1>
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {packages.map(pkg => (
              <div key={pkg.id} className="bg-white border border-gray-200 rounded-lg">
                <div className="p-6">
                  <h3 className="text-lg font-medium text-gray-900">{pkg.name}</h3>
                  <p className="mt-2 text-3xl font-bold text-gray-900">${pkg.price}</p>
                  <p className="mt-3 text-sm text-gray-600">{pkg.description}</p>
                  <p className="mt-4 text-sm text-gray-500">Up to {pkg.adLimit} ads</p>
                  <p className="mt-4 text-sm text-gray-500">
                    Channels: {pkg.supportedChannels?.join(', ') || 'Not configured'}
                  </p>
                  <button
                    onClick={() => handleSubscribe(pkg.id)}
                    className="mt-6 w-full bg-gray-800 text-white py-2 px-4 rounded-md hover:bg-gray-700"
                  >
                    Subscribe
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default PackagesPage;
