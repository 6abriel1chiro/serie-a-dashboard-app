import React from 'react';
import LiveIndicator from './LiveIndicator';
import { teams } from '../data/serieAData';

interface MatchCardProps {
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  status: string;
  minute: number;
  onClick: () => void;
}

const MatchCard: React.FC<MatchCardProps> = ({ homeTeam, awayTeam, homeScore, awayScore, status, minute, onClick }) => {
  const homeTeamData = teams.find(t => t.name === homeTeam);
  const awayTeamData = teams.find(t => t.name === awayTeam);

  return (
    <div onClick={onClick} className="bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-sm border border-slate-700/50 rounded-xl p-4 hover:border-blue-500/50 transition-all cursor-pointer hover:scale-105 hover:shadow-xl hover:shadow-blue-500/20">
      <div className="flex justify-between items-center mb-3">
        {status === 'live' ? (
          <LiveIndicator minute={minute} />
        ) : status === 'finished' ? (
          <span className="text-gray-400 text-sm font-semibold">FT</span>
        ) : (
          <span className="text-blue-400 text-sm font-semibold">UPCOMING</span>
        )}
      </div>
      
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 flex-1">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs" style={{ backgroundColor: homeTeamData?.color }}>
              {homeTeamData?.short}
            </div>
            <span className="text-white font-semibold">{homeTeam}</span>
          </div>
          <span className="text-3xl font-bold text-white">{homeScore}</span>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 flex-1">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs" style={{ backgroundColor: awayTeamData?.color }}>
              {awayTeamData?.short}
            </div>
            <span className="text-white font-semibold">{awayTeam}</span>
          </div>
          <span className="text-3xl font-bold text-white">{awayScore}</span>
        </div>
      </div>
    </div>
  );
};

export default MatchCard;
