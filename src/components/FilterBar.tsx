import React from 'react';

interface FilterBarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  statusFilter: string;
  onStatusChange: (value: string) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ searchTerm, onSearchChange, statusFilter, onStatusChange }) => {
  return (
    <div className="bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-sm border border-slate-700/50 rounded-xl p-4 mb-6">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search teams..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onStatusChange('all')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              statusFilter === 'all' ? 'bg-blue-500 text-white' : 'bg-slate-700/50 text-gray-300 hover:bg-slate-700'
            }`}
          >
            All
          </button>
          <button
            onClick={() => onStatusChange('live')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              statusFilter === 'live' ? 'bg-red-500 text-white' : 'bg-slate-700/50 text-gray-300 hover:bg-slate-700'
            }`}
          >
            Live
          </button>
          <button
            onClick={() => onStatusChange('finished')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              statusFilter === 'finished' ? 'bg-green-500 text-white' : 'bg-slate-700/50 text-gray-300 hover:bg-slate-700'
            }`}
          >
            Finished
          </button>
          <button
            onClick={() => onStatusChange('upcoming')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              statusFilter === 'upcoming' ? 'bg-yellow-500 text-white' : 'bg-slate-700/50 text-gray-300 hover:bg-slate-700'
            }`}
          >
            Upcoming
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
