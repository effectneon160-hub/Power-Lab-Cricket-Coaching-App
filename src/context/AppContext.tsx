import React, { useState, createContext, useContext, ReactNode } from 'react';
export type ScreenType =
'splash' |
'onboarding' |
'auth' |
'subscription' |
'home' |
'training' |
'video' |
'progress' |
'leaderboard' |
'community' |
'post' |
'chat' |
'live' |
'notifications' |
'profile' |
'admin';
interface AppState {
  currentScreen: ScreenType;
  screenProps: any;
  navigationStack: {
    screen: ScreenType;
    props: any;
  }[];
  user: {
    name: string;
    points: number;
    rank: number;
    streak: number;
    drillsCompleted: number;
    isPremium: boolean;
  };
  completedDrills: string[];
  notifications: number;
}
interface AppContextType extends AppState {
  navigate: (screen: ScreenType, props?: any) => void;
  goBack: () => void;
  completeDrill: (drillId: string, points: number) => void;
  markNotificationsRead: () => void;
  login: () => void;
  subscribe: () => void;
  logout: () => void;
}
const initialState: AppState = {
  currentScreen: 'splash',
  screenProps: {},
  navigationStack: [],
  user: {
    name: 'Marcus Johnson',
    points: 2450,
    rank: 17,
    streak: 12,
    drillsCompleted: 47,
    isPremium: false
  },
  completedDrills: ['week1-drill1', 'week1-drill2', 'week1-drill3'],
  notifications: 3
};
const AppContext = createContext<AppContextType | undefined>(undefined);
export const AppProvider: React.FC<{
  children: ReactNode;
}> = ({ children }) => {
  const [state, setState] = useState<AppState>(initialState);
  const navigate = (screen: ScreenType, props: any = {}) => {
    setState((prev) => ({
      ...prev,
      currentScreen: screen,
      screenProps: props,
      navigationStack: [
      ...prev.navigationStack,
      {
        screen: prev.currentScreen,
        props: prev.screenProps
      }]

    }));
  };
  const goBack = () => {
    setState((prev) => {
      if (prev.navigationStack.length === 0) return prev;
      const newStack = [...prev.navigationStack];
      const previous = newStack.pop()!;
      return {
        ...prev,
        currentScreen: previous.screen,
        screenProps: previous.props,
        navigationStack: newStack
      };
    });
  };
  const completeDrill = (drillId: string, points: number) => {
    if (state.completedDrills.includes(drillId)) return;
    setState((prev) => ({
      ...prev,
      completedDrills: [...prev.completedDrills, drillId],
      user: {
        ...prev.user,
        points: prev.user.points + points,
        drillsCompleted: prev.user.drillsCompleted + 1,
        // Simulate rank improvement occasionally
        rank:
        prev.user.drillsCompleted % 3 === 0 ?
        Math.max(1, prev.user.rank - 1) :
        prev.user.rank
      }
    }));
  };
  const markNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: 0
    }));
  };
  const login = () => {
    navigate('subscription');
  };
  const subscribe = () => {
    setState((prev) => ({
      ...prev,
      user: {
        ...prev.user,
        isPremium: true
      }
    }));
    navigate('home');
  };
  const logout = () => {
    setState({
      ...initialState,
      currentScreen: 'auth'
    });
  };
  return (
    <AppContext.Provider
      value={{
        ...state,
        navigate,
        goBack,
        completeDrill,
        markNotificationsRead,
        login,
        subscribe,
        logout
      }}>
      
      {children}
    </AppContext.Provider>);

};
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};