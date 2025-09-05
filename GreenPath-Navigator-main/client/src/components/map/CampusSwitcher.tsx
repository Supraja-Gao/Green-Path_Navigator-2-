import React from 'react';

interface CampusSwitcherProps {
  selectedCampus: string;
  onCampusChange: (campus: string) => void;
  campuses: Record<string, any>;
}

const CampusSwitcher: React.FC<CampusSwitcherProps> = ({
  selectedCampus,
  onCampusChange,
  campuses
}) => {
  return (
    <div className="absolute top-4 left-4 z-[1000] bg-white rounded-lg shadow-lg p-3">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-sm font-medium text-gray-700">Select Campus:</span>
      </div>
      <select
        value={selectedCampus}
        onChange={(e) => onCampusChange(e.target.value)}
        className="w-48 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {Object.entries(campuses).map(([key, campus]) => (
          <option key={key} value={key}>
            {campus.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CampusSwitcher;
