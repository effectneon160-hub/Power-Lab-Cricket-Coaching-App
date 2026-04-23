import React from 'react';
import {
  Play,
  Trophy,
  Flame,
  CheckCircle2,
  Calendar,
  ChevronRight } from
'lucide-react';
import { useAppContext } from '../context/AppContext';
export default function HomeScreen() {
  const { user, navigate } = useAppContext();
  return (
    <div className="flex flex-col h-full bg-brand-dark overflow-y-auto no-scrollbar pb-24">
      {/* Header */}
      <div className="pt-6 px-6 pb-4 flex justify-between items-center">
        <div>
          <p className="text-brand-muted text-sm">Welcome back,</p>
          <h1 className="font-display text-2xl font-bold text-white">
            {user.name.split(' ')[0]}!
          </h1>
        </div>
        <button
          onClick={() => navigate('profile')}
          className="w-12 h-12 rounded-full bg-brand-surface border-2 border-brand-border overflow-hidden">
          
          <img
            src="https://i.pravatar.cc/150?u=marcus"
            alt="Profile"
            className="w-full h-full object-cover" />
          
        </button>
      </div>

      {/* Stats Row */}
      <div className="px-6 grid grid-cols-3 gap-3 mb-6">
        <div className="bg-brand-surface rounded-xl p-3 flex flex-col items-center justify-center border border-brand-border">
          <Trophy size={20} className="text-brand-orange mb-1" />
          <span className="text-xs text-brand-muted">Rank</span>
          <span className="font-bold text-white">#{user.rank}</span>
        </div>
        <div className="bg-brand-surface rounded-xl p-3 flex flex-col items-center justify-center border border-brand-border">
          <div className="text-brand-green font-bold text-lg mb-1">
            {user.points}
          </div>
          <span className="text-xs text-brand-muted">Points</span>
        </div>
        <div className="bg-brand-surface rounded-xl p-3 flex flex-col items-center justify-center border border-brand-border">
          <Flame size={20} className="text-red-500 mb-1" />
          <span className="text-xs text-brand-muted">Streak</span>
          <span className="font-bold text-white">{user.streak} Days</span>
        </div>
      </div>

      {/* Main Progress Card */}
      <div className="px-6 mb-6">
        <div className="bg-gradient-to-br from-brand-surface to-brand-card rounded-2xl p-5 border border-brand-border relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-brand-orange/10 rounded-full blur-2xl"></div>

          <div className="flex justify-between items-center mb-4 relative z-10">
            <div>
              <h3 className="font-semibold text-white mb-1">
                8-Week Power Program
              </h3>
              <p className="text-sm text-brand-muted">Week 4 • 68% Complete</p>
            </div>
            {/* Simple CSS Ring Chart */}
            <div className="relative w-14 h-14 flex items-center justify-center">
              <svg
                className="w-full h-full transform -rotate-90"
                viewBox="0 0 36 36">
                
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#2A2A3E"
                  strokeWidth="3" />
                
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#FF6B2C"
                  strokeWidth="3"
                  strokeDasharray="68, 100" />
                
              </svg>
              <span className="absolute text-xs font-bold text-white">68%</span>
            </div>
          </div>

          <button
            onClick={() => navigate('training')}
            className="w-full bg-brand-orange text-white font-semibold py-3 rounded-xl flex items-center justify-center space-x-2 relative z-10">
            
            <Play size={18} fill="currentColor" />
            <span>Continue Training</span>
          </button>
        </div>
      </div>

      {/* Live Session Card */}
      <div className="px-6 mb-6">
        <div className="bg-brand-surface rounded-2xl p-4 border border-brand-border flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
              <Calendar size={20} className="text-red-500" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">
                Next Live Session
              </h4>
              <p className="text-xs text-brand-muted">Starts in 2h 15m</p>
            </div>
          </div>
          <button
            onClick={() => navigate('live')}
            className="px-4 py-2 bg-brand-dark border border-brand-border rounded-lg text-sm font-medium text-white hover:bg-brand-border transition-colors">
            
            View
          </button>
        </div>
      </div>

      {/* Weekly Tasks */}
      <div className="px-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold text-white">Weekly Tasks</h3>
          <span className="text-xs text-brand-orange font-medium">
            1/3 Completed
          </span>
        </div>
        <div className="space-y-3">
          {[
          {
            id: 1,
            title: 'Complete Week 4 Drills',
            pts: 150,
            done: false
          },
          {
            id: 2,
            title: 'Post a swing video in Lounge',
            pts: 50,
            done: true
          },
          {
            id: 3,
            title: 'Attend Live Masterclass',
            pts: 100,
            done: false
          }].
          map((task) =>
          <div
            key={task.id}
            className="bg-brand-surface rounded-xl p-4 border border-brand-border flex items-center justify-between">
            
              <div className="flex items-center space-x-3">
                {task.done ?
              <CheckCircle2 size={20} className="text-brand-green" /> :

              <div className="w-5 h-5 rounded-full border-2 border-brand-muted" />
              }
                <span
                className={`text-sm ${task.done ? 'text-brand-muted line-through' : 'text-white'}`}>
                
                  {task.title}
                </span>
              </div>
              <span className="text-xs font-bold text-brand-orange">
                +{task.pts}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Recent Achievements */}
      <div className="px-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold text-white">Recent Badges</h3>
          <button
            onClick={() => navigate('profile')}
            className="text-xs text-brand-muted flex items-center">
            
            View All <ChevronRight size={14} />
          </button>
        </div>
        <div className="flex space-x-4 overflow-x-auto no-scrollbar pb-2">
          {[
          {
            icon: '🎯',
            name: 'Sharpshooter'
          },
          {
            icon: '⚡',
            name: 'Power Hitter'
          },
          {
            icon: '🔥',
            name: '7 Day Streak'
          }].
          map((badge, idx) =>
          <div
            key={idx}
            className="bg-brand-surface border border-brand-border rounded-xl p-3 flex flex-col items-center min-w-[80px]">
            
              <div className="text-2xl mb-1">{badge.icon}</div>
              <span className="text-[10px] text-brand-muted text-center leading-tight">
                {badge.name}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>);

}