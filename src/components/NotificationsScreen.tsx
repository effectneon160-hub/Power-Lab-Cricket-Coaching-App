import React, { useEffect } from 'react';
import { ChevronLeft, Trophy, Bell, Video, TrendingUp } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
const notifications = [
{
  id: 1,
  type: 'rank',
  title: 'Rank Up!',
  desc: 'You moved up to #17 on the global leaderboard.',
  time: '2h ago',
  read: false,
  icon: TrendingUp,
  color: 'text-brand-green',
  bg: 'bg-brand-green/10'
},
{
  id: 2,
  type: 'reminder',
  title: 'Task Reminder',
  desc: "Don't forget to complete your Week 4 drills.",
  time: '5h ago',
  read: false,
  icon: Bell,
  color: 'text-brand-orange',
  bg: 'bg-brand-orange/10'
},
{
  id: 3,
  type: 'session',
  title: 'Live Session Soon',
  desc: 'Weekly Masterclass starts in 2 hours.',
  time: '1d ago',
  read: true,
  icon: Video,
  color: 'text-blue-500',
  bg: 'bg-blue-500/10'
},
{
  id: 4,
  type: 'achievement',
  title: 'New Badge Earned',
  desc: 'You earned the "7 Day Streak" badge.',
  time: '2d ago',
  read: true,
  icon: Trophy,
  color: 'text-yellow-500',
  bg: 'bg-yellow-500/10'
}];

export default function NotificationsScreen() {
  const { goBack, markNotificationsRead } = useAppContext();
  useEffect(() => {
    markNotificationsRead();
  }, []);
  return (
    <div className="flex flex-col h-full bg-brand-dark">
      {/* Header */}
      <div className="h-14 flex items-center justify-between px-4 border-b border-brand-border bg-brand-surface z-10 shrink-0">
        <div className="flex items-center">
          <button
            onClick={goBack}
            className="p-2 -ml-2 text-white hover:text-brand-orange transition-colors">
            
            <ChevronLeft size={24} />
          </button>
          <span className="ml-2 font-medium text-white">Notifications</span>
        </div>
        <button className="text-xs text-brand-orange font-medium">
          Mark all read
        </button>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        <div className="divide-y divide-brand-border/50">
          {notifications.map((notif) => {
            const Icon = notif.icon;
            return (
              <div
                key={notif.id}
                className={`p-4 flex items-start space-x-4 ${notif.read ? 'bg-brand-dark' : 'bg-brand-surface'}`}>
                
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${notif.bg}`}>
                  
                  <Icon size={18} className={notif.color} />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h4
                      className={`text-sm font-semibold ${notif.read ? 'text-brand-light' : 'text-white'}`}>
                      
                      {notif.title}
                    </h4>
                    <span className="text-[10px] text-brand-muted">
                      {notif.time}
                    </span>
                  </div>
                  <p className="text-xs text-brand-muted leading-relaxed">
                    {notif.desc}
                  </p>
                </div>
                {!notif.read &&
                <div className="w-2 h-2 bg-brand-orange rounded-full mt-1.5 shrink-0"></div>
                }
              </div>);

          })}
        </div>
      </div>
    </div>);

}