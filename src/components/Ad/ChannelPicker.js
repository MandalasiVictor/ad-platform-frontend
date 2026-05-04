import React from 'react';

const ChannelPicker = ({ channels, selectedChannel, onChannelChange }) => {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700">Channel</label>
      <select
        value={selectedChannel?.id || ''}
        onChange={(e) => onChannelChange(channels.find(c => c.id === parseInt(e.target.value)))}
        className="mt-1 block w-full border-gray-300 rounded-md focus:ring-gray-500 focus:border-gray-500 sm:text-sm"
      >
        <option value="">Select a channel</option>
        {channels.map(channel => (
          <option key={channel.id} value={channel.id}>{channel.name}</option>
        ))}
      </select>
    </div>
  );
};

export default ChannelPicker;