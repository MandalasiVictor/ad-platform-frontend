import React from 'react';

const DimensionSelector = ({ dimensions, selectedDimension, onDimensionChange }) => {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">Dimension</label>
      <div className="grid grid-cols-2 gap-4">
        {dimensions.map(dimension => (
          <div
            key={`${dimension.width}x${dimension.height}`}
            onClick={() => onDimensionChange(dimension)}
            className={`border rounded-md p-4 cursor-pointer ${
              selectedDimension?.width === dimension.width && selectedDimension?.height === dimension.height
                ? 'border-gray-800 bg-gray-100'
                : 'border-gray-300'
            }`}
          >
            <div className="text-sm font-medium">{dimension.width} x {dimension.height}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DimensionSelector;