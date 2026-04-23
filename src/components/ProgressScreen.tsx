import React from 'react';
import { Target, Clock, Zap, TrendingUp } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
export default function ProgressScreen() {
  const { user } = useAppContext();
  // Dummy data for charts
  const weeklyData = [
  {
    day: 'M',
    value: 40
  },
  {
    day: 'T',
    value: 70
  },
  {
    day: 'W',
    value: 30
  },
  {
    day: 'T',
    value: 90
  },
  {
    day: 'F',
    value: 60
  },
  {
    day: 'S',
    value: 100
  },
  {
    day: 'S',
    value: 80
  }];

  return (
    <div className="flex flex-col h-full bg-brand-dark overflow-y-auto no-scrollbar pb-24">
      {/* Header */}
      <div className="pt-12 pb-6 px-6 bg-brand-surface border-b border-brand-border sticky top-0 z-20">
        <h1 className="font-display text-2xl font-bold text-white">
          Your Progress
        </h1>
      </div>

      {/* Overview Ring */}
      <div className="p-6 flex flex-col items-center justify-center border-b border-brand-border/50">
        <div className="relative w-48 h-48 flex items-center justify-center mb-4">
          <svg
            className="w-full h-full transform -rotate-90"
            viewBox="0 0 36 36">
            
            <path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="#2A2A3E"
              strokeWidth="2" />
            
            <path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="#00E676"
              strokeWidth="2"
              strokeDasharray="68, 100" />
            
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="font-display text-4xl font-bold text-white">
              68%
            </span>
            <span className="text-xs text-brand-muted uppercase tracking-wider">
              Program Complete
            </span>
          </div>
        </div>
        <p className="text-sm text-brand-muted text-center max-w-[250px]">
          You're on track to finish the 8-Week Power Program by next month.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="p-6 grid grid-cols-2 gap-4">
        <div className="bg-brand-surface border border-brand-border rounded-2xl p-4 flex flex-col">
          <Target size={20} className="text-brand-orange mb-2" />
          <span className="text-2xl font-bold text-white mb-1">
            {user.drillsCompleted}
          </span>
          <span className="text-xs text-brand-muted">Drills Completed</span>
        </div>
        <div className="bg-brand-surface border border-brand-border rounded-2xl p-4 flex flex-col">
          <Clock size={20} className="text-blue-500 mb-2" />
          <span className="text-2xl font-bold text-white mb-1">23.5</span>
          <span className="text-xs text-brand-muted">Hours Trained</span>
        </div>
        <div className="bg-brand-surface border border-brand-border rounded-2xl p-4 flex flex-col">
          <Zap size={20} className="text-brand-green mb-2" />
          <span className="text-2xl font-bold text-white mb-1">
            {user.points}
          </span>
          <span className="text-xs text-brand-muted">Total Points</span>
        </div>
        <div className="bg-brand-surface border border-brand-border rounded-2xl p-4 flex flex-col">
          <TrendingUp size={20} className="text-red-500 mb-2" />
          <span className="text-2xl font-bold text-white mb-1">
            {user.streak}
          </span>
          <span className="text-xs text-brand-muted">Day Streak</span>
        </div>
      </div>

      {/* Weekly Activity Chart */}
      <div className="px-6 mb-6">
        <h3 className="font-semibold text-white mb-4">Weekly Activity</h3>
        <div className="bg-brand-surface border border-brand-border rounded-2xl p-5">
          <div className="flex items-end justify-between h-32 mb-4">
            {weeklyData.map((item, idx) =>
            <div key={idx} className="flex flex-col items-center w-8">
                <div
                className="w-full bg-brand-dark rounded-t-sm relative flex justify-center"
                style={{
                  height: '100%'
                }}>
                
                  <div
                  className={`absolute bottom-0 w-full rounded-t-sm transition-all duration-1000 ${idx === 5 ? 'bg-brand-orange' : 'bg-brand-border'}`}
                  style={{
                    height: `${item.value}%`
                  }}>
                </div>
                </div>
              </div>
            )}
          </div>
          <div className="flex justify-between text-[10px] text-brand-muted font-medium">
            {weeklyData.map((item, idx) =>
            <span
              key={idx}
              className={`w-8 text-center ${idx === 5 ? 'text-brand-orange' : ''}`}>
              
                {item.day}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>);

}