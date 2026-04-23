import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  Video,
  Calendar,
  Users,
  Clock,
  PlayCircle } from
'lucide-react';
import { useAppContext } from '../context/AppContext';
export default function LiveSessionScreen() {
  const { goBack } = useAppContext();
  const [timeLeft, setTimeLeft] = useState({
    hours: 2,
    minutes: 15,
    seconds: 45
  });
  // Fake countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0)
        return {
          ...prev,
          seconds: prev.seconds - 1
        };
        if (prev.minutes > 0)
        return {
          ...prev,
          minutes: prev.minutes - 1,
          seconds: 59
        };
        if (prev.hours > 0)
        return {
          ...prev,
          hours: prev.hours - 1,
          minutes: 59,
          seconds: 59
        };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  const isLive =
  timeLeft.hours === 0 && timeLeft.minutes === 0 && timeLeft.seconds === 0;
  return (
    <div className="flex flex-col h-full bg-brand-dark">
      {/* Header */}
      <div className="h-14 flex items-center px-4 border-b border-brand-border bg-brand-surface z-10 shrink-0">
        <button
          onClick={goBack}
          className="p-2 -ml-2 text-white hover:text-brand-orange transition-colors">
          
          <ChevronLeft size={24} />
        </button>
        <span className="ml-2 font-medium text-white">Live Sessions</span>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar p-6">
        {/* Next Session Card */}
        <div className="bg-gradient-to-br from-brand-surface to-brand-card border border-brand-border rounded-2xl p-6 mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/10 rounded-full blur-2xl"></div>

          <div className="flex items-center space-x-2 mb-4">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
            <span className="text-xs font-bold text-red-500 uppercase tracking-wider">
              Next Session
            </span>
          </div>

          <h2 className="font-display text-2xl font-bold text-white mb-2">
            Weekly Power Hitting Masterclass
          </h2>
          <p className="text-sm text-brand-muted mb-6">
            Join Coach Sarah for a deep dive into advanced power generation
            techniques.
          </p>

          <div className="flex items-center space-x-4 mb-8">
            <img
              src="https://i.pravatar.cc/150?u=sarah"
              alt=""
              className="w-12 h-12 rounded-full border-2 border-brand-border" />
            
            <div>
              <p className="text-sm font-semibold text-white">
                Coach Sarah Jenkins
              </p>
              <p className="text-xs text-brand-muted">Head Coach</p>
            </div>
          </div>

          {/* Countdown */}
          <div className="flex justify-center space-x-4 mb-8">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-brand-dark border border-brand-border rounded-xl flex items-center justify-center mb-1">
                <span className="font-display text-2xl font-bold text-white">
                  {String(timeLeft.hours).padStart(2, '0')}
                </span>
              </div>
              <span className="text-[10px] text-brand-muted uppercase">
                Hours
              </span>
            </div>
            <div className="text-2xl font-bold text-brand-muted mt-3">:</div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-brand-dark border border-brand-border rounded-xl flex items-center justify-center mb-1">
                <span className="font-display text-2xl font-bold text-white">
                  {String(timeLeft.minutes).padStart(2, '0')}
                </span>
              </div>
              <span className="text-[10px] text-brand-muted uppercase">
                Mins
              </span>
            </div>
            <div className="text-2xl font-bold text-brand-muted mt-3">:</div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-brand-dark border border-brand-border rounded-xl flex items-center justify-center mb-1">
                <span className="font-display text-2xl font-bold text-brand-orange">
                  {String(timeLeft.seconds).padStart(2, '0')}
                </span>
              </div>
              <span className="text-[10px] text-brand-muted uppercase">
                Secs
              </span>
            </div>
          </div>

          <button
            disabled={!isLive}
            className={`w-full py-4 rounded-xl font-semibold flex items-center justify-center space-x-2 transition-all ${isLive ? 'bg-brand-orange text-white shadow-[0_0_20px_rgba(255,107,44,0.3)]' : 'bg-brand-dark border border-brand-border text-brand-muted'}`}>
            
            <Video size={20} />
            <span>{isLive ? 'Join Zoom Session' : 'Waiting to Start...'}</span>
          </button>
        </div>

        {/* Past Sessions */}
        <h3 className="font-semibold text-white mb-4">Past Recordings</h3>
        <div className="space-y-4">
          {[
          {
            title: 'Mastering the Pull Shot',
            date: 'Oct 12',
            duration: '45m',
            views: 120
          },
          {
            title: 'Spin Bowling Defense',
            date: 'Oct 5',
            duration: '50m',
            views: 85
          }].
          map((session, idx) =>
          <div
            key={idx}
            className="bg-brand-surface border border-brand-border rounded-xl p-4 flex items-center">
            
              <div className="w-16 h-16 bg-brand-dark rounded-lg flex items-center justify-center mr-4 shrink-0 relative group cursor-pointer">
                <PlayCircle size={24} className="text-brand-orange" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-white mb-1">
                  {session.title}
                </h4>
                <div className="flex items-center space-x-3 text-xs text-brand-muted">
                  <span className="flex items-center">
                    <Calendar size={12} className="mr-1" /> {session.date}
                  </span>
                  <span className="flex items-center">
                    <Clock size={12} className="mr-1" /> {session.duration}
                  </span>
                  <span className="flex items-center">
                    <Users size={12} className="mr-1" /> {session.views}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>);

}