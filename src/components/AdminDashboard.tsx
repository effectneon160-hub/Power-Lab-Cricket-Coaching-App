import React, { useState } from 'react';
import {
  ChevronLeft,
  Users,
  Video,
  Trophy,
  Calendar,
  BarChart2,
  Plus,
  Search } from
'lucide-react';
import { useAppContext } from '../context/AppContext';
export default function AdminDashboard() {
  const { goBack } = useAppContext();
  const [activeTab, setActiveTab] = useState('overview');
  return (
    <div className="flex flex-col h-full bg-brand-dark">
      {/* Header */}
      <div className="h-14 flex items-center px-4 border-b border-brand-border bg-brand-surface z-10 shrink-0">
        <button
          onClick={goBack}
          className="p-2 -ml-2 text-white hover:text-brand-orange transition-colors">
          
          <ChevronLeft size={24} />
        </button>
        <span className="ml-2 font-medium text-white">Admin Control Panel</span>
      </div>

      {/* Web-style Sidebar/Tabs for Mobile */}
      <div className="flex overflow-x-auto no-scrollbar bg-brand-surface border-b border-brand-border shrink-0">
        {[
        {
          id: 'overview',
          icon: BarChart2,
          label: 'Overview'
        },
        {
          id: 'users',
          icon: Users,
          label: 'Users'
        },
        {
          id: 'content',
          icon: Video,
          label: 'Content'
        },
        {
          id: 'sessions',
          icon: Calendar,
          label: 'Sessions'
        }].
        map((tab) =>
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`flex items-center space-x-2 px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${activeTab === tab.id ? 'border-brand-orange text-brand-orange' : 'border-transparent text-brand-muted'}`}>
          
            <tab.icon size={16} />
            <span>{tab.label}</span>
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'overview' &&
        <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-brand-surface border border-brand-border rounded-xl p-4">
                <p className="text-xs text-brand-muted mb-1">Total Users</p>
                <p className="text-2xl font-bold text-white">1,248</p>
                <p className="text-[10px] text-brand-green mt-1">
                  ↑ 12% this month
                </p>
              </div>
              <div className="bg-brand-surface border border-brand-border rounded-xl p-4">
                <p className="text-xs text-brand-muted mb-1">Active Today</p>
                <p className="text-2xl font-bold text-white">342</p>
                <p className="text-[10px] text-brand-green mt-1">
                  ↑ 5% vs yesterday
                </p>
              </div>
              <div className="bg-brand-surface border border-brand-border rounded-xl p-4">
                <p className="text-xs text-brand-muted mb-1">MRR</p>
                <p className="text-2xl font-bold text-white">£12.4k</p>
                <p className="text-[10px] text-brand-green mt-1">
                  ↑ 8% this month
                </p>
              </div>
              <div className="bg-brand-surface border border-brand-border rounded-xl p-4">
                <p className="text-xs text-brand-muted mb-1">Completion</p>
                <p className="text-2xl font-bold text-white">48%</p>
                <p className="text-[10px] text-brand-muted mt-1">
                  Avg program rate
                </p>
              </div>
            </div>

            <div className="bg-brand-surface border border-brand-border rounded-xl p-4 mt-4">
              <h3 className="text-sm font-semibold text-white mb-4">
                Recent Signups
              </h3>
              <div className="space-y-3">
                {[1, 2, 3].map((i) =>
              <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-brand-dark rounded-full"></div>
                      <div>
                        <p className="text-sm text-white">New User {i}</p>
                        <p className="text-[10px] text-brand-muted">
                          Premium Plan
                        </p>
                      </div>
                    </div>
                    <span className="text-xs text-brand-muted">2h ago</span>
                  </div>
              )}
              </div>
            </div>
          </div>
        }

        {activeTab === 'content' &&
        <div className="space-y-4">
            <button className="w-full bg-brand-orange text-white py-3 rounded-xl font-medium flex items-center justify-center space-x-2">
              <Plus size={18} />
              <span>Add New Module</span>
            </button>

            <div className="bg-brand-surface border border-brand-border rounded-xl overflow-hidden">
              <div className="p-3 border-b border-brand-border bg-brand-dark/50">
                <h3 className="text-sm font-semibold text-white">
                  8-Week Power Program
                </h3>
              </div>
              <div className="divide-y divide-brand-border">
                {[
              'Week 1: Foundation',
              'Week 2: Bat Path',
              'Week 3: Power'].
              map((week, idx) =>
              <div
                key={idx}
                className="p-3 flex items-center justify-between">
                
                    <span className="text-sm text-brand-light">{week}</span>
                    <button className="text-xs text-brand-orange">Edit</button>
                  </div>
              )}
              </div>
            </div>
          </div>
        }

        {activeTab === 'users' &&
        <div className="space-y-4">
            <div className="relative">
              <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" />
            
              <input
              type="text"
              placeholder="Search users..."
              className="w-full bg-brand-surface border border-brand-border rounded-lg py-2 pl-9 pr-4 text-sm text-white focus:outline-none" />
            
            </div>
            <div className="bg-brand-surface border border-brand-border rounded-xl divide-y divide-brand-border">
              {['Marcus Johnson', 'Alex Hales', 'David Warner'].map(
              (name, idx) =>
              <div
                key={idx}
                className="p-3 flex items-center justify-between">
                
                    <div>
                      <p className="text-sm text-white">{name}</p>
                      <p className="text-[10px] text-brand-muted">
                        Premium • Active today
                      </p>
                    </div>
                    <button className="text-xs bg-brand-dark border border-brand-border px-2 py-1 rounded text-white">
                      Manage
                    </button>
                  </div>

            )}
            </div>
          </div>
        }
      </div>
    </div>);

}