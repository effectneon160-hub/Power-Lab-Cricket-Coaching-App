import React, { useState } from 'react';
import { Trophy, ChevronUp, ChevronDown, Minus } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
const leaderboardData = [
{
  id: 1,
  name: 'Alex Hales',
  points: 12450,
  rank: 1,
  change: 'up',
  avatar: 'https://i.pravatar.cc/150?u=alex'
},
{
  id: 2,
  name: 'David Warner',
  points: 11800,
  rank: 2,
  change: 'same',
  avatar: 'https://i.pravatar.cc/150?u=david'
},
{
  id: 3,
  name: 'Jos Buttler',
  points: 11200,
  rank: 3,
  change: 'down',
  avatar: 'https://i.pravatar.cc/150?u=jos'
},
{
  id: 4,
  name: 'Glenn Maxwell',
  points: 10500,
  rank: 4,
  change: 'up',
  avatar: 'https://i.pravatar.cc/150?u=glenn'
},
{
  id: 5,
  name: 'Ben Stokes',
  points: 9800,
  rank: 5,
  change: 'up',
  avatar: 'https://i.pravatar.cc/150?u=ben'
},
{
  id: 6,
  name: 'Hardik Pandya',
  points: 9200,
  rank: 6,
  change: 'down',
  avatar: 'https://i.pravatar.cc/150?u=hardik'
},
{
  id: 7,
  name: 'Andre Russell',
  points: 8900,
  rank: 7,
  change: 'same',
  avatar: 'https://i.pravatar.cc/150?u=andre'
},
// ... skipping to user
{
  id: 17,
  name: 'Marcus Johnson',
  points: 2450,
  rank: 17,
  change: 'up',
  avatar: 'https://i.pravatar.cc/150?u=marcus',
  isUser: true
}];

export default function LeaderboardScreen() {
  const [tab, setTab] = useState<'global' | 'weekly'>('global');
  const { user } = useAppContext();
  return (
    <div className="flex flex-col h-full bg-brand-dark relative">
      {/* Header */}
      <div className="pt-12 pb-4 px-6 bg-brand-surface border-b border-brand-border z-20">
        <h1 className="font-display text-2xl font-bold text-white mb-4">
          Leaderboard
        </h1>

        {/* Tabs */}
        <div className="flex p-1 bg-brand-dark rounded-xl border border-brand-border">
          <button
            onClick={() => setTab('global')}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${tab === 'global' ? 'bg-brand-surface text-white shadow-sm' : 'text-brand-muted'}`}>
            
            Global
          </button>
          <button
            onClick={() => setTab('weekly')}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${tab === 'weekly' ? 'bg-brand-surface text-white shadow-sm' : 'text-brand-muted'}`}>
            
            This Week
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-32">
        {/* Podium (Top 3) */}
        <div className="flex justify-center items-end h-48 px-6 mt-6 mb-8 space-x-2">
          {/* Rank 2 */}
          <div className="flex flex-col items-center w-1/3">
            <div className="relative mb-2">
              <img
                src={leaderboardData[1].avatar}
                alt=""
                className="w-14 h-14 rounded-full border-2 border-[#C0C0C0] object-cover" />
              
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-6 h-6 bg-[#C0C0C0] rounded-full flex items-center justify-center text-brand-dark text-xs font-bold border-2 border-brand-dark">
                2
              </div>
            </div>
            <span className="text-xs text-white font-medium truncate w-full text-center">
              {leaderboardData[1].name.split(' ')[0]}
            </span>
            <span className="text-[10px] text-brand-muted">
              {leaderboardData[1].points}
            </span>
            <div className="w-full h-16 bg-gradient-to-t from-brand-surface to-transparent border-t-2 border-[#C0C0C0] mt-2 rounded-t-lg opacity-50"></div>
          </div>

          {/* Rank 1 */}
          <div className="flex flex-col items-center w-1/3 z-10">
            <Trophy size={24} className="text-[#FFD700] mb-1" />
            <div className="relative mb-2">
              <img
                src={leaderboardData[0].avatar}
                alt=""
                className="w-16 h-16 rounded-full border-2 border-[#FFD700] object-cover" />
              
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-6 h-6 bg-[#FFD700] rounded-full flex items-center justify-center text-brand-dark text-xs font-bold border-2 border-brand-dark">
                1
              </div>
            </div>
            <span className="text-sm text-white font-bold truncate w-full text-center">
              {leaderboardData[0].name.split(' ')[0]}
            </span>
            <span className="text-[10px] text-brand-orange font-bold">
              {leaderboardData[0].points}
            </span>
            <div className="w-full h-24 bg-gradient-to-t from-brand-surface to-transparent border-t-2 border-[#FFD700] mt-2 rounded-t-lg opacity-80"></div>
          </div>

          {/* Rank 3 */}
          <div className="flex flex-col items-center w-1/3">
            <div className="relative mb-2">
              <img
                src={leaderboardData[2].avatar}
                alt=""
                className="w-12 h-12 rounded-full border-2 border-[#CD7F32] object-cover" />
              
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-5 h-5 bg-[#CD7F32] rounded-full flex items-center justify-center text-brand-dark text-[10px] font-bold border-2 border-brand-dark">
                3
              </div>
            </div>
            <span className="text-xs text-white font-medium truncate w-full text-center">
              {leaderboardData[2].name.split(' ')[0]}
            </span>
            <span className="text-[10px] text-brand-muted">
              {leaderboardData[2].points}
            </span>
            <div className="w-full h-12 bg-gradient-to-t from-brand-surface to-transparent border-t-2 border-[#CD7F32] mt-2 rounded-t-lg opacity-40"></div>
          </div>
        </div>

        {/* List */}
        <div className="px-4 space-y-2">
          {leaderboardData.slice(3).map((player) =>
          <div
            key={player.id}
            className={`flex items-center p-3 rounded-xl border ${player.isUser ? 'bg-brand-orange/10 border-brand-orange' : 'bg-brand-surface border-brand-border'}`}>
            
              <div className="w-8 text-center text-sm font-bold text-brand-muted mr-2">
                {player.rank}
              </div>
              <img
              src={player.avatar}
              alt=""
              className="w-10 h-10 rounded-full object-cover mr-3" />
            
              <div className="flex-1">
                <h4
                className={`text-sm font-semibold ${player.isUser ? 'text-brand-orange' : 'text-white'}`}>
                
                  {player.name}
                </h4>
                <p className="text-xs text-brand-muted">{player.points} pts</p>
              </div>
              <div className="w-8 flex justify-center">
                {player.change === 'up' &&
              <ChevronUp size={16} className="text-brand-green" />
              }
                {player.change === 'down' &&
              <ChevronDown size={16} className="text-red-500" />
              }
                {player.change === 'same' &&
              <Minus size={16} className="text-brand-muted" />
              }
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Sticky User Bar */}
      <div className="absolute bottom-20 inset-x-0 p-4 bg-brand-dark/90 backdrop-blur-md border-t border-brand-border z-30">
        <div className="flex items-center justify-between bg-brand-surface border border-brand-orange rounded-xl p-3 shadow-[0_0_15px_rgba(255,107,44,0.15)]">
          <div className="flex items-center">
            <span className="text-brand-orange font-bold mr-3">
              #{user.rank}
            </span>
            <img
              src="https://i.pravatar.cc/150?u=marcus"
              alt=""
              className="w-8 h-8 rounded-full mr-2" />
            
            <span className="text-sm font-semibold text-white">You</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-sm font-bold text-white">
              {user.points} pts
            </span>
            <ChevronUp size={16} className="text-brand-green" />
          </div>
        </div>
      </div>
    </div>);

}