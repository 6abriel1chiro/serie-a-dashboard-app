import React, { useState } from 'react';
import { teams } from '../data/serieAData';

const StandingsTable: React.FC = () => {
  const [sortedTeams, setSortedTeams] = useState([...teams]);
  const [sortField, setSortField] = useState<string>('pts');

  const handleSort = (field: string) => {
    const sorted = [...sortedTeams].sort((a, b) => {
      if (field === 'pts' || field === 'gf' || field === 'ga') {
        return (b as any)[field] - (a as any)[field];
      }
      return 0;
    });
    setSortedTeams(sorted);
    setSortField(field);
  };

  return (
    <div className="bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-sm border border-slate-700/50 rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-900/80 border-b border-slate-700">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-bold text-gray-300 uppercase">#</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-gray-300 uppercase">Team</th>
              <th className="px-4 py-3 text-center text-xs font-bold text-gray-300 uppercase">P</th>
              <th className="px-4 py-3 text-center text-xs font-bold text-gray-300 uppercase">W</th>
              <th className="px-4 py-3 text-center text-xs font-bold text-gray-300 uppercase">D</th>
              <th className="px-4 py-3 text-center text-xs font-bold text-gray-300 uppercase">L</th>
              <th onClick={() => handleSort('gf')} className="px-4 py-3 text-center text-xs font-bold text-gray-300 uppercase cursor-pointer hover:text-blue-400">GF</th>
              <th onClick={() => handleSort('ga')} className="px-4 py-3 text-center text-xs font-bold text-gray-300 uppercase cursor-pointer hover:text-blue-400">GA</th>
              <th className="px-4 py-3 text-center text-xs font-bold text-gray-300 uppercase">GD</th>
              <th onClick={() => handleSort('pts')} className="px-4 py-3 text-center text-xs font-bold text-blue-400 uppercase cursor-pointer">PTS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700/50">
            {sortedTeams.map((team, index) => (
              <tr key={team.id} className="hover:bg-slate-700/30 transition-colors">
                <td className="px-4 py-3 text-gray-400 font-semibold">{index + 1}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center text-white font-bold text-xs" style={{ backgroundColor: team.color }}>
                      {team.short.substring(0, 1)}
                    </div>
                    <span className="text-white font-semibold">{team.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-center text-gray-300">{team.played}</td>
                <td className="px-4 py-3 text-center text-green-400">{team.won}</td>
                <td className="px-4 py-3 text-center text-yellow-400">{team.drawn}</td>
                <td className="px-4 py-3 text-center text-red-400">{team.lost}</td>
                <td className="px-4 py-3 text-center text-gray-300">{team.gf}</td>
                <td className="px-4 py-3 text-center text-gray-300">{team.ga}</td>
                <td className="px-4 py-3 text-center text-gray-300">{team.gf - team.ga}</td>
                <td className="px-4 py-3 text-center text-blue-400 font-bold text-lg">{team.pts}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StandingsTable;
