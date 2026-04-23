import React from 'react';
import {
  Settings,
  Edit2,
  Shield,
  LogOut,
  ChevronRight,
  Bell } from
'lucide-react';
import { useAppContext } from '../context/AppContext';
export default function ProfileScreen() {
  const { user, navigate, logout, notifications } = useAppContext();
  return (
    <div className="flex flex-col h-full bg-brand-dark overflow-y-auto no-scrollbar pb-24">
      {/* Header */}
      <div className="pt-12 pb-4 px-6 flex justify-between items-center sticky top-0 bg-brand-dark z-20">
        <h1 className="font-display text-2xl font-bold text-white">Profile</h1>
        <div className="flex space-x-4">
          <button
            onClick={() => navigate('notifications')}
            className="relative text-white">
            
            <Bell size={24} />
            {notifications > 0 &&
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-orange text-[10px] font-bold flex items-center justify-center rounded-full">
                {notifications}
              </span>
            }
          </button>
          <button className="text-white">
            <Settings size={24} />
          </button>
        </div>
      </div>

      {/* User Info */}
      <div className="px-6 flex flex-col items-center mb-8">
        <div className="relative mb-4">
          <img
            src="https://i.pravatar.cc/150?u=marcus"
            alt=""
            className="w-24 h-24 rounded-full border-4 border-brand-surface object-cover" />
          
          <button className="absolute bottom-0 right-0 w-8 h-8 bg-brand-orange rounded-full flex items-center justify-center text-white border-2 border-brand-dark">
            <Edit2 size={14} />
          </button>
        </div>
        <h2 className="font-display text-xl font-bold text-white mb-1">
          {user.name}
        </h2>
        <p className="text-sm text-brand-muted mb-3">Member since Jan 2024</p>
        {user.isPremium &&
        <span className="px-3 py-1 bg-brand-orange/20 text-brand-orange text-xs font-bold rounded-full border border-brand-orange/30">
            PRO MEMBER
          </span>
        }
      </div>

      {/* Badges */}
      <div className="px-6 mb-8">
        <h3 className="font-semibold text-white mb-4">Achievements</h3>
        <div className="grid grid-cols-4 gap-3">
          {[
          {
            icon: '🎯',
            name: 'Sharpshooter',
            earned: true
          },
          {
            icon: '⚡',
            name: 'Power Hitter',
            earned: true
          },
          {
            icon: '🔥',
            name: '7 Day Streak',
            earned: true
          },
          {
            icon: '🏆',
            name: 'Top 10',
            earned: false
          },
          {
            icon: '🏏',
            name: '100 Drills',
            earned: false
          },
          {
            icon: '⭐',
            name: 'Master',
            earned: false
          }].
          map((badge, idx) =>
          <div
            key={idx}
            className={`bg-brand-surface border rounded-xl p-3 flex flex-col items-center ${badge.earned ? 'border-brand-border' : 'border-brand-border/30 opacity-50'}`}>
            
              <div className="text-2xl mb-1">{badge.icon}</div>
              <span className="text-[9px] text-brand-muted text-center leading-tight">
                {badge.name}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Settings List */}
      <div className="px-6 space-y-2">
        <button className="w-full bg-brand-surface border border-brand-border rounded-xl p-4 flex items-center justify-between hover:bg-brand-border/50 transition-colors">
          <div className="flex items-center space-x-3">
            <Shield size={20} className="text-brand-muted" />
            <span className="text-sm font-medium text-white">
              Account Settings
            </span>
          </div>
          <ChevronRight size={18} className="text-brand-muted" />
        </button>

        <button
          onClick={() => navigate('admin')}
          className="w-full bg-brand-surface border border-brand-border rounded-xl p-4 flex items-center justify-between hover:bg-brand-border/50 transition-colors">
          
          <div className="flex items-center space-x-3">
            <Settings size={20} className="text-brand-orange" />
            <span className="text-sm font-medium text-brand-orange">
              Admin Dashboard (Demo)
            </span>
          </div>
          <ChevronRight size={18} className="text-brand-orange" />
        </button>

        <button
          onClick={logout}
          className="w-full bg-brand-surface border border-brand-border rounded-xl p-4 flex items-center justify-between hover:bg-red-500/10 transition-colors mt-4">
          
          <div className="flex items-center space-x-3">
            <LogOut size={20} className="text-red-500" />
            <span className="text-sm font-medium text-red-500">Log Out</span>
          </div>
        </button>
      </div>
    </div>);

}