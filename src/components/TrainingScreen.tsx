import React, { useState } from 'react';
import { Play, Lock, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
const programData = [
{
  week: 1,
  title: 'Foundation & Stance',
  status: 'completed',
  drills: [
  {
    id: 'w1d1',
    title: 'Perfecting the Grip',
    duration: '5 min',
    completed: true
  },
  {
    id: 'w1d2',
    title: 'Balanced Stance Setup',
    duration: '8 min',
    completed: true
  },
  {
    id: 'w1d3',
    title: 'Weight Transfer Basics',
    duration: '10 min',
    completed: true
  }]

},
{
  week: 2,
  title: 'Bat Path & Swing Plane',
  status: 'completed',
  drills: [
  {
    id: 'w2d1',
    title: 'High Elbow Drill',
    duration: '7 min',
    completed: true
  },
  {
    id: 'w2d2',
    title: 'Straight Bat Defense',
    duration: '12 min',
    completed: true
  },
  {
    id: 'w2d3',
    title: 'The V-Zone Hitting',
    duration: '15 min',
    completed: true
  }]

},
{
  week: 3,
  title: 'Power Generation',
  status: 'completed',
  drills: [
  {
    id: 'w3d1',
    title: 'Hip Rotation Mechanics',
    duration: '10 min',
    completed: true
  },
  {
    id: 'w3d2',
    title: 'Medicine Ball Throws',
    duration: '15 min',
    completed: true
  },
  {
    id: 'w3d3',
    title: 'Bottom Hand Power',
    duration: '12 min',
    completed: true
  }]

},
{
  week: 4,
  title: 'Advanced Shot Making',
  status: 'active',
  drills: [
  {
    id: 'w4d1',
    title: 'Mastering the Cover Drive',
    duration: '15 min',
    completed: true
  },
  {
    id: 'w4d2',
    title: 'The Perfect Pull Shot',
    duration: '12 min',
    completed: false
  },
  {
    id: 'w4d3',
    title: 'Lofted Shots Timing',
    duration: '20 min',
    completed: false
  }]

},
{
  week: 5,
  title: 'Playing Spin Bowling',
  status: 'locked',
  drills: []
},
{
  week: 6,
  title: 'Pace & Bounce',
  status: 'locked',
  drills: []
}];

export default function TrainingScreen() {
  const { navigate, completedDrills } = useAppContext();
  const [expandedWeek, setExpandedWeek] = useState<number>(4);
  const toggleWeek = (week: number, status: string) => {
    if (status === 'locked') return;
    setExpandedWeek(expandedWeek === week ? 0 : week);
  };
  const handleDrillClick = (drill: any, weekTitle: string) => {
    navigate('video', {
      drill,
      weekTitle
    });
  };
  return (
    <div className="flex flex-col h-full bg-brand-dark overflow-y-auto no-scrollbar pb-24">
      {/* Header */}
      <div className="pt-12 pb-6 px-6 bg-brand-surface border-b border-brand-border sticky top-0 z-20">
        <h1 className="font-display text-2xl font-bold text-white mb-2">
          Training Programs
        </h1>
        <div className="flex items-center space-x-2 text-sm">
          <span className="text-brand-orange font-medium">
            8-Week Power Program
          </span>
          <span className="text-brand-muted">•</span>
          <span className="text-brand-muted">68% Complete</span>
        </div>
      </div>

      {/* Program List */}
      <div className="p-6 space-y-4">
        {programData.map((week) => {
          const isExpanded = expandedWeek === week.week;
          const isLocked = week.status === 'locked';
          const isActive = week.status === 'active';
          return (
            <div
              key={week.week}
              className={`rounded-2xl border overflow-hidden transition-all ${isActive ? 'border-brand-orange bg-brand-surface' : isLocked ? 'border-brand-border/50 bg-brand-dark opacity-75' : 'border-brand-border bg-brand-surface'}`}>
              
              {/* Week Header */}
              <button
                onClick={() => toggleWeek(week.week, week.status)}
                className="w-full p-4 flex items-center justify-between">
                
                <div className="flex items-center space-x-4">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${isActive ? 'bg-brand-orange text-white' : isLocked ? 'bg-brand-dark border border-brand-border text-brand-muted' : 'bg-brand-green/20 text-brand-green'}`}>
                    
                    {isLocked ?
                    <Lock size={16} /> :
                    week.status === 'completed' ?
                    <CheckCircle2 size={20} /> :

                    <span className="font-bold text-sm">W{week.week}</span>
                    }
                  </div>
                  <div className="text-left">
                    <h3
                      className={`font-semibold ${isLocked ? 'text-brand-muted' : 'text-white'}`}>
                      
                      {week.title}
                    </h3>
                    <p className="text-xs text-brand-muted">
                      {isLocked ?
                      'Unlocks in 7 days' :
                      week.status === 'completed' ?
                      'Completed' :
                      '3 Drills • 47 mins'}
                    </p>
                  </div>
                </div>
                {!isLocked &&
                <div className="text-brand-muted">
                    {isExpanded ?
                  <ChevronUp size={20} /> :

                  <ChevronDown size={20} />
                  }
                  </div>
                }
              </button>

              {/* Drills List (Expanded State) */}
              {isExpanded && !isLocked &&
              <div className="px-4 pb-4 pt-2 border-t border-brand-border/50 bg-brand-dark/50">
                  <div className="space-y-2 mt-2">
                    {week.drills.map((drill) => {
                    const isDrillCompleted =
                    completedDrills.includes(drill.id) || drill.completed;
                    return (
                      <button
                        key={drill.id}
                        onClick={() => handleDrillClick(drill, week.title)}
                        className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-brand-surface transition-colors group">
                        
                          <div className="flex items-center space-x-3">
                            <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${isDrillCompleted ? 'bg-brand-green/20 text-brand-green' : 'bg-brand-surface border border-brand-border text-white group-hover:bg-brand-orange group-hover:border-brand-orange group-hover:text-white transition-colors'}`}>
                            
                              {isDrillCompleted ?
                            <CheckCircle2 size={16} /> :

                            <Play size={12} fill="currentColor" />
                            }
                            </div>
                            <div className="text-left">
                              <p
                              className={`text-sm font-medium ${isDrillCompleted ? 'text-brand-muted' : 'text-white'}`}>
                              
                                {drill.title}
                              </p>
                              <p className="text-xs text-brand-muted">
                                {drill.duration}
                              </p>
                            </div>
                          </div>
                          <span className="text-xs font-medium text-brand-orange bg-brand-orange/10 px-2 py-1 rounded">
                            +50 pts
                          </span>
                        </button>);

                  })}
                  </div>
                </div>
              }
            </div>);

        })}
      </div>
    </div>);

}