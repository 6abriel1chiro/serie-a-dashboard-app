import React, { useState, useMemo } from 'react';
import MatchCard from './MatchCard';
import StandingsTable from './StandingsTable';
import MatchDetail from './MatchDetail';
import TopScorers from './TopScorers';
import FilterBar from './FilterBar';
import { matches } from '../data/matchesData';

const AppLayout: React.FC = () => {
  const [selectedMatch, setSelectedMatch] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('matches');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredMatches = useMemo(() => {
    return matches.filter(match => {
      const matchesSearch = match.homeTeam.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           match.awayTeam.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || match.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [searchTerm, statusFilter]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#001489] via-slate-900 to-black">
      {/* Hero Section */}
      <div className="relative h-[400px] overflow-hidden">
        <img 
          src="https://d64gsuwffb70l.cloudfront.net/6902054e2304fa110b729f75_1761740160134_9b4f4a83.webp" 
          alt="Serie A Stadium" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-6xl md:text-7xl font-black text-white mb-4 tracking-tight">SERIE A</h1>
          <p className="text-xl md:text-2xl text-blue-400 font-bold mb-6">Live Match Analytics</p>
          <div className="flex gap-4">
            <button 
              onClick={() => setActiveTab('matches')}
              className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-bold text-lg transition-all transform hover:scale-105"
            >
              View Matches
            </button>
            <button 
              onClick={() => setActiveTab('standings')}
              className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-3 rounded-lg font-bold text-lg border border-white/30 transition-all transform hover:scale-105"
            >
              Standings
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-slate-900/80 backdrop-blur-sm border-b border-slate-700 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-1 overflow-x-auto">
            {['matches', 'standings', 'scorers'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-4 font-bold uppercase text-sm transition-all ${
                  activeTab === tab
                    ? 'text-blue-400 border-b-2 border-blue-400'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === 'matches' && (
          <>
            <FilterBar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              statusFilter={statusFilter}
              onStatusChange={setStatusFilter}
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMatches.map((match) => (
                <MatchCard
                  key={match.id}
                  {...match}
                  onClick={() => setSelectedMatch(match)}
                />
              ))}
            </div>
          </>
        )}

        {activeTab === 'standings' && (
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">League Standings</h2>
            <StandingsTable />
          </div>
        )}

        {activeTab === 'scorers' && <TopScorers />}
      </div>

      {selectedMatch && (
        <MatchDetail match={selectedMatch} onClose={() => setSelectedMatch(null)} />
      )}
    </div>
  );
};

export default AppLayout;
