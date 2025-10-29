import React from 'react';

interface LiveIndicatorProps {
  minute?: number;
}

const LiveIndicator: React.FC<LiveIndicatorProps> = ({ minute }) => {
  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
        <div className="absolute inset-0 w-2 h-2 bg-red-500 rounded-full animate-ping"></div>
      </div>
      <span className="text-red-500 font-bold text-sm">LIVE {minute}'</span>
    </div>
  );
};

export default LiveIndicator;
