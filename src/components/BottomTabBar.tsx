import React from 'react';
import { Home, PlaySquare, Trophy, Users, User } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
export const BottomTabBar: React.FC = () => {
  const { currentScreen, navigate } = useAppContext();
  const tabs = [
  {
    id: 'home',
    icon: Home,
    label: 'Home'
  },
  {
    id: 'training',
    icon: PlaySquare,
    label: 'Training'
  },
  {
    id: 'leaderboard',
    icon: Trophy,
    label: 'Rank'
  },
  {
    id: 'community',
    icon: Users,
    label: 'Community'
  },
  {
    id: 'profile',
    icon: User,
    label: 'Profile'
  }] as
  const;
  // Only show on main screens
  const mainScreens = [
  'home',
  'training',
  'leaderboard',
  'community',
  'profile',
  'progress'];

  if (!mainScreens.includes(currentScreen)) return null;
  return (
    <div className="absolute bottom-0 left-0 right-0 h-20 bg-brand-surface border-t border-brand-border flex items-center justify-around px-2 pb-4 z-50">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive =
        currentScreen === tab.id ||
        currentScreen === 'progress' && tab.id === 'home';
        return (
          <button
            key={tab.id}
            onClick={() => navigate(tab.id as any)}
            className={`flex flex-col items-center justify-center w-16 h-full space-y-1 transition-colors ${isActive ? 'text-brand-orange' : 'text-brand-muted hover:text-brand-light'}`}>
            
            <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            <span className="text-[10px] font-medium">{tab.label}</span>
          </button>);

      })}
    </div>);

};