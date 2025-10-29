import React from 'react';
import { topScorers } from '../data/matchesData';

const TopScorers: React.FC = () => {
  return (
    <div className="bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6">
      <h3 className="text-2xl font-bold text-white mb-6">Top Scorers</h3>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {topScorers.map((player, index) => (
          <div key={index} className="bg-slate-900/50 rounded-lg p-4 hover:bg-slate-700/30 transition-colors border border-slate-700/50">
            <div className="flex items-center gap-3 mb-3">
              <img src={player.img} alt={player.name} className="w-12 h-12 rounded-full object-cover" />
              <div className="flex-1">
                <div className="text-white font-bold text-sm">{player.name}</div>
                <div className="text-gray-400 text-xs">{player.team}</div>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-400">{player.goals}</div>
                <div className="text-xs text-gray-400">Goals</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">{player.assists}</div>
                <div className="text-xs text-gray-400">Assists</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopScorers;
