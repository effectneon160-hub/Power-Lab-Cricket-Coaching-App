import React, { useState } from 'react';
import {
  ChevronLeft,
  Play,
  Pause,
  Maximize,
  Volume2,
  CheckCircle2,
  Award } from
'lucide-react';
import { useAppContext } from '../context/AppContext';
export default function VideoPlayerScreen() {
  const { goBack, screenProps, completeDrill, completedDrills } =
  useAppContext();
  const [isPlaying, setIsPlaying] = useState(false);
  const drill = screenProps?.drill || {
    id: 'w4d2',
    title: 'The Perfect Pull Shot',
    duration: '12 min'
  };
  const weekTitle = screenProps?.weekTitle || 'Advanced Shot Making';
  const isCompleted = completedDrills.includes(drill.id);
  const handleComplete = () => {
    if (!isCompleted) {
      completeDrill(drill.id, 50);
      // Could add a toast notification here
    }
  };
  return (
    <div className="flex flex-col h-full bg-brand-dark">
      {/* Header */}
      <div className="h-14 flex items-center px-4 border-b border-brand-border bg-brand-dark z-10">
        <button
          onClick={goBack}
          className="p-2 -ml-2 text-white hover:text-brand-orange transition-colors">
          
          <ChevronLeft size={24} />
        </button>
        <span className="ml-2 font-medium text-sm text-brand-muted truncate">
          {weekTitle}
        </span>
      </div>

      {/* Video Player Area */}
      <div className="w-full aspect-video bg-black relative group">
        {/* Fake Video Thumbnail */}
        <img
          src="https://images.unsplash.com/photo-1531415074968-036ba1b575da?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
          alt="Cricket Training"
          className="w-full h-full object-cover opacity-60" />
        

        {/* Play Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-16 h-16 bg-brand-orange/90 rounded-full flex items-center justify-center text-white shadow-lg backdrop-blur-sm transform transition hover:scale-105">
            
            {isPlaying ?
            <Pause size={24} fill="currentColor" /> :

            <Play size={24} fill="currentColor" className="ml-1" />
            }
          </button>
        </div>

        {/* Video Controls (Fake) */}
        <div className="absolute bottom-0 inset-x-0 h-12 bg-gradient-to-t from-black/80 to-transparent px-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="flex items-center space-x-4 text-white">
            <button>
              <Play size={16} fill="currentColor" />
            </button>
            <span className="text-xs font-medium">02:14 / 12:00</span>
          </div>
          <div className="flex items-center space-x-4 text-white">
            <button>
              <Volume2 size={16} />
            </button>
            <button>
              <Maximize size={16} />
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-0 inset-x-0 h-1 bg-white/20">
          <div className="h-full bg-brand-orange w-1/5"></div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto no-scrollbar p-6">
        <div className="flex justify-between items-start mb-2">
          <h1 className="font-display text-2xl font-bold text-white leading-tight">
            {drill.title}
          </h1>
          <div className="bg-brand-surface border border-brand-border px-2 py-1 rounded text-xs font-medium text-brand-muted shrink-0 ml-4">
            {drill.duration}
          </div>
        </div>

        <div className="flex items-center space-x-2 mb-6">
          <span className="px-2 py-1 bg-brand-orange/10 text-brand-orange text-xs font-bold rounded">
            Intermediate
          </span>
          <span className="px-2 py-1 bg-brand-surface border border-brand-border text-brand-muted text-xs font-medium rounded">
            +50 Points
          </span>
        </div>

        {/* Action Button */}
        <button
          onClick={handleComplete}
          disabled={isCompleted}
          className={`w-full py-4 rounded-xl font-semibold flex items-center justify-center space-x-2 mb-8 transition-all ${isCompleted ? 'bg-brand-green/10 text-brand-green border border-brand-green/20' : 'bg-brand-orange text-white active:scale-[0.98] shadow-[0_0_20px_rgba(255,107,44,0.2)]'}`}>
          
          {isCompleted ?
          <>
              <CheckCircle2 size={20} />
              <span>Completed</span>
            </> :

          <>
              <Award size={20} />
              <span>Mark as Completed</span>
            </>
          }
        </button>

        {/* Instructions */}
        <div className="space-y-6">
          <div>
            <h3 className="text-white font-semibold mb-2 flex items-center">
              <span className="w-6 h-6 rounded-full bg-brand-surface flex items-center justify-center text-xs mr-2 border border-brand-border">
                1
              </span>
              Setup & Stance
            </h3>
            <p className="text-brand-muted text-sm leading-relaxed pl-8">
              Start with a slightly wider base than normal. Keep your weight
              evenly distributed, but be ready to transfer it quickly to the
              back foot.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-2 flex items-center">
              <span className="w-6 h-6 rounded-full bg-brand-surface flex items-center justify-center text-xs mr-2 border border-brand-border">
                2
              </span>
              Execution
            </h3>
            <p className="text-brand-muted text-sm leading-relaxed pl-8">
              As the ball drops short, push back and across. Extend your arms
              fully and roll your wrists at the point of contact to keep the
              ball down.
            </p>
          </div>

          <div className="bg-brand-surface rounded-xl p-4 border border-brand-border mt-4">
            <h4 className="text-sm font-bold text-white mb-1">Coach's Tip</h4>
            <p className="text-xs text-brand-muted">
              "Don't pre-meditate the shot. Let the length of the ball dictate
              your movement. If it's not short enough, defend."
            </p>
          </div>
        </div>
      </div>
    </div>);

}