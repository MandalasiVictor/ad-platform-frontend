import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import api from '../../services/api';
import ChannelPicker from './ChannelPicker';
import DimensionSelector from './DimensionSelector';

const CreateAdPage = () => {
  const [channels, setChannels] = useState([]);
  const [selectedChannel, setSelectedChannel] = useState(null);
  const [selectedDimension, setSelectedDimension] = useState(null);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();

  useEffect(() => {
    fetchChannels();
  }, []);

  const fetchChannels = async () => {
    try {
      const response = await api.get('/channels');
      setChannels(Array.isArray(response.data) ? response.data : []);
      setErrorMessage('');
    } catch (error) {
      console.error('Failed to fetch channels', error);
      setChannels([]);
      setErrorMessage(error.response?.data?.message || 'Failed to fetch channels.');
    } finally {
      setPageLoading(false);
    }
  };

  const handleChannelChange = (channel) => {
    setSelectedChannel(channel);
    setSelectedDimension(null);
  };

  const onSubmit = async (data) => {
    if (!selectedDimension) {
      alert('Please select a dimension');
      return;
    }

    setLoading(true);
    try {
      // Create ad
      const adData = {
        title: data.title,
        description: data.description,
        channelId: selectedChannel.id,
        width: selectedDimension.width,
        height: selectedDimension.height,
        startDate: data.startDate ? new Date(data.startDate).toISOString() : null,
        endDate: data.endDate ? new Date(data.endDate).toISOString() : null,
      };
      const adResponse = await api.post('/ads', adData);
      const ad = adResponse.data;

      // Upload file if provided
      if (file) {
        const formData = new FormData();
        formData.append('file', file);
        await api.post(`/ads/${ad.id}/upload`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
      }

      // Submit for approval
      await api.post(`/ads/${ad.id}/submit`);

      navigate('/');
    } catch (error) {
      console.error('Failed to create ad', error);
      setErrorMessage(error.response?.data?.message || 'Failed to create ad.');
    } finally {
      setLoading(false);
    }
  };

  if (pageLoading) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-900">Create Ad</h1>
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
          <div className="bg-white border border-gray-200 rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {errorMessage && (
                  <div className="rounded border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {errorMessage}
                  </div>
                )}

                <div>
                  <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                    Ad Title
                  </label>
                  <input
                    type="text"
                    id="title"
                    {...register('title', { required: 'Title is required' })}
                    className="mt-1 block w-full border-gray-300 rounded-md focus:ring-gray-500 focus:border-gray-500 sm:text-sm"
                  />
                  {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>}
                </div>

                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                    Description
                  </label>
                  <textarea
                    id="description"
                    rows="4"
                    {...register('description', { required: 'Description is required' })}
                    className="mt-1 block w-full border-gray-300 rounded-md focus:ring-gray-500 focus:border-gray-500 sm:text-sm"
                  />
                  {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>}
                </div>

                <ChannelPicker
                  channels={channels}
                  selectedChannel={selectedChannel}
                  onChannelChange={handleChannelChange}
                />

                {selectedChannel && (
                  <DimensionSelector
                    dimensions={selectedChannel.dimensions || []}
                    selectedDimension={selectedDimension}
                    onDimensionChange={setSelectedDimension}
                  />
                )}

                <div>
                  <label htmlFor="startDate" className="block text-sm font-medium text-gray-700">
                    Start Date
                  </label>
                  <input
                    type="datetime-local"
                    id="startDate"
                    {...register('startDate')}
                    className="mt-1 block w-full border-gray-300 rounded-md focus:ring-gray-500 focus:border-gray-500 sm:text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="endDate" className="block text-sm font-medium text-gray-700">
                    End Date
                  </label>
                  <input
                    type="datetime-local"
                    id="endDate"
                    {...register('endDate')}
                    className="mt-1 block w-full border-gray-300 rounded-md focus:ring-gray-500 focus:border-gray-500 sm:text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="file" className="block text-sm font-medium text-gray-700">
                    Ad Asset
                  </label>
                  <input
                    type="file"
                    id="file"
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                    className="mt-1 block w-full text-sm text-gray-700"
                  />
                  <p className="mt-1 text-sm text-gray-500">
                    Optional. Upload an image or file for this ad before submission.
                  </p>
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={loading || !selectedChannel}
                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md text-sm font-medium text-white bg-gray-800 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 disabled:opacity-50"
                  >
                    {loading ? 'Creating...' : 'Create Ad'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CreateAdPage;
