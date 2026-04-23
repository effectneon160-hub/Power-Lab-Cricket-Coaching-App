import React, { Suspense, lazy } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AppProvider, useAppContext } from './context/AppContext';
import { BottomTabBar } from './components/BottomTabBar';
// Placeholder imports for screens we'll build next
const SplashScreen = lazy(() =>
import('./components/SplashScreen').catch(() => ({
  default: () =>
  <div className="p-8 text-center text-brand-muted">Loading Splash...</div>

}))
);
const OnboardingScreens = lazy(() =>
import('./components/OnboardingScreens').catch(() => ({
  default: () =>
  <div className="p-8 text-center text-brand-muted">
        Loading Onboarding...
      </div>

}))
);
const AuthScreens = lazy(() =>
import('./components/AuthScreens').catch(() => ({
  default: () =>
  <div className="p-8 text-center text-brand-muted">Loading Auth...</div>

}))
);
const SubscriptionScreen = lazy(() =>
import('./components/SubscriptionScreen').catch(() => ({
  default: () =>
  <div className="p-8 text-center text-brand-muted">
        Loading Subscription...
      </div>

}))
);
const HomeScreen = lazy(() =>
import('./components/HomeScreen').catch(() => ({
  default: () =>
  <div className="p-8 text-center text-brand-muted">Loading Home...</div>

}))
);
const TrainingScreen = lazy(() =>
import('./components/TrainingScreen').catch(() => ({
  default: () =>
  <div className="p-8 text-center text-brand-muted">
        Loading Training...
      </div>

}))
);
const VideoPlayerScreen = lazy(() =>
import('./components/VideoPlayerScreen').catch(() => ({
  default: () =>
  <div className="p-8 text-center text-brand-muted">Loading Video...</div>

}))
);
const ProgressScreen = lazy(() =>
import('./components/ProgressScreen').catch(() => ({
  default: () =>
  <div className="p-8 text-center text-brand-muted">
        Loading Progress...
      </div>

}))
);
const LeaderboardScreen = lazy(() =>
import('./components/LeaderboardScreen').catch(() => ({
  default: () =>
  <div className="p-8 text-center text-brand-muted">
        Loading Leaderboard...
      </div>

}))
);
const CommunityScreen = lazy(() =>
import('./components/CommunityScreen').catch(() => ({
  default: () =>
  <div className="p-8 text-center text-brand-muted">
        Loading Community...
      </div>

}))
);
const PostDetailScreen = lazy(() =>
import('./components/PostDetailScreen').catch(() => ({
  default: () =>
  <div className="p-8 text-center text-brand-muted">Loading Post...</div>

}))
);
const ChatScreen = lazy(() =>
import('./components/ChatScreen').catch(() => ({
  default: () =>
  <div className="p-8 text-center text-brand-muted">Loading Chat...</div>

}))
);
const LiveSessionScreen = lazy(() =>
import('./components/LiveSessionScreen').catch(() => ({
  default: () =>
  <div className="p-8 text-center text-brand-muted">
        Loading Live Session...
      </div>

}))
);
const NotificationsScreen = lazy(() =>
import('./components/NotificationsScreen').catch(() => ({
  default: () =>
  <div className="p-8 text-center text-brand-muted">
        Loading Notifications...
      </div>

}))
);
const ProfileScreen = lazy(() =>
import('./components/ProfileScreen').catch(() => ({
  default: () =>
  <div className="p-8 text-center text-brand-muted">Loading Profile...</div>

}))
);
const AdminDashboard = lazy(() =>
import('./components/AdminDashboard').catch(() => ({
  default: () =>
  <div className="p-8 text-center text-brand-muted">Loading Admin...</div>

}))
);
const ScreenRenderer = () => {
  const { currentScreen } = useAppContext();
  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen />;
      case 'onboarding':
        return <OnboardingScreens />;
      case 'auth':
        return <AuthScreens />;
      case 'subscription':
        return <SubscriptionScreen />;
      case 'home':
        return <HomeScreen />;
      case 'training':
        return <TrainingScreen />;
      case 'video':
        return <VideoPlayerScreen />;
      case 'progress':
        return <ProgressScreen />;
      case 'leaderboard':
        return <LeaderboardScreen />;
      case 'community':
        return <CommunityScreen />;
      case 'post':
        return <PostDetailScreen />;
      case 'chat':
        return <ChatScreen />;
      case 'live':
        return <LiveSessionScreen />;
      case 'notifications':
        return <NotificationsScreen />;
      case 'profile':
        return <ProfileScreen />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <SplashScreen />;
    }
  };
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={currentScreen}
        initial={{
          opacity: 0,
          y: 10
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        exit={{
          opacity: 0,
          y: -10
        }}
        transition={{
          duration: 0.2
        }}
        className="w-full h-full overflow-hidden relative bg-brand-dark">
        
        <Suspense
          fallback={
          <div className="flex h-full items-center justify-center text-brand-orange">
              <div className="w-8 h-8 border-4 border-brand-orange border-t-transparent rounded-full animate-spin"></div>
            </div>
          }>
          
          {renderScreen()}
        </Suspense>
      </motion.div>
    </AnimatePresence>);

};
export function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center p-4 font-sans text-brand-light selection:bg-brand-orange selection:text-white">
        {/* Mobile Phone Frame */}
        <div className="w-[390px] h-[844px] bg-brand-dark rounded-[3rem] border-[12px] border-neutral-900 overflow-hidden relative shadow-2xl flex flex-col ring-1 ring-white/10">
          {/* Dynamic Island / Notch Area */}
          <div className="absolute top-0 inset-x-0 h-7 flex justify-center z-50 pointer-events-none">
            <div className="w-32 h-7 bg-neutral-900 rounded-b-3xl"></div>
          </div>

          {/* Status Bar (Fake) */}
          <div className="absolute top-0 inset-x-0 h-12 flex items-center justify-between px-6 z-40 pointer-events-none text-[13px] font-medium">
            <span>9:41</span>
            <div className="flex items-center space-x-2">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
              </svg>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M15.5 14.5c0-2.8 2.2-5 5-5 .36 0 .71.04 1.05.11L23.64 7c-.45-.34-4.93-4-11.64-4C5.28 3 .81 6.66.36 7l11.63 14.49.01.01.01-.01 3.49-4.35z" />
              </svg>
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M15.67 4H14V2h-4v2H8.33C7.6 4 7 4.6 7 5.33v15.33C7 21.4 7.6 22 8.33 22h7.33c.74 0 1.34-.6 1.34-1.33V5.33C17 4.6 16.4 4 15.67 4z" />
              </svg>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 relative overflow-hidden pt-12">
            <ScreenRenderer />
          </div>

          {/* Bottom Navigation */}
          <BottomTabBar />

          {/* Home Indicator */}
          <div className="absolute bottom-1 inset-x-0 h-4 flex justify-center items-center z-50 pointer-events-none">
            <div className="w-32 h-1 bg-white/30 rounded-full"></div>
          </div>
        </div>
      </div>
    </AppProvider>);

}