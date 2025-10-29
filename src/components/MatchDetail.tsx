import React from 'react';
import { teams } from '../data/serieAData';

interface MatchDetailProps {
  match: any;
  onClose: () => void;
}

const MatchDetail: React.FC<MatchDetailProps> = ({ match, onClose }) => {
  const homeTeamData = teams.find(t => t.name === match.homeTeam);
  const awayTeamData = teams.find(t => t.name === match.awayTeam);

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-slate-700" onClick={(e) => e.stopPropagation()}>
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white">Match Details</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl">&times;</button>
          </div>

          <div className="grid grid-cols-3 gap-8 mb-8">
            <div className="text-center">
              <div className="w-20 h-20 rounded-full mx-auto mb-3 flex items-center justify-center text-white font-bold text-2xl" style={{ backgroundColor: homeTeamData?.color }}>
                {homeTeamData?.short}
              </div>
              <h3 className="text-xl font-bold text-white">{match.homeTeam}</h3>
            </div>
            <div className="text-center flex flex-col justify-center">
              <div className="text-5xl font-bold text-white mb-2">{match.homeScore} - {match.awayScore}</div>
              <div className="text-blue-400 font-semibold">{match.status === 'live' ? `${match.minute}'` : match.status.toUpperCase()}</div>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 rounded-full mx-auto mb-3 flex items-center justify-center text-white font-bold text-2xl" style={{ backgroundColor: awayTeamData?.color }}>
                {awayTeamData?.short}
              </div>
              <h3 className="text-xl font-bold text-white">{match.awayTeam}</h3>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-900/50 rounded-xl p-4">
              <h4 className="text-white font-bold mb-3">Possession</h4>
              <div className="flex items-center gap-2 mb-2">
                <div className="flex-1 bg-slate-700 rounded-full h-4 overflow-hidden">
                  <div className="bg-blue-500 h-full" style={{ width: `${match.homePossession}%` }}></div>
                </div>
                <span className="text-white font-bold w-12 text-right">{match.homePossession}%</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-slate-700 rounded-full h-4 overflow-hidden">
                  <div className="bg-red-500 h-full" style={{ width: `${match.awayPossession}%` }}></div>
                </div>
                <span className="text-white font-bold w-12 text-right">{match.awayPossession}%</span>
              </div>
            </div>

            <div className="bg-slate-900/50 rounded-xl p-4">
              <h4 className="text-white font-bold mb-3">Shots</h4>
              <div className="flex justify-between items-center mb-2">
                <span className="text-white font-bold text-2xl">{match.homeShots}</span>
                <span className="text-gray-400">Home</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white font-bold text-2xl">{match.awayShots}</span>
                <span className="text-gray-400">Away</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatchDetail;
