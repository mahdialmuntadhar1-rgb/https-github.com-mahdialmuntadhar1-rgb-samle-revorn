import React from 'react';
import { NavigationProvider, useNavigation } from './context/NavigationContext';
import { BottomNav } from './components/BottomNav';
import { HomeScreen } from './screens/HomeScreen';
import { BusinessDetailScreen } from './screens/BusinessDetailScreen';
import { StoryViewerScreen } from './screens/StoryViewerScreen';
import { SearchScreen } from './screens/SearchScreen';
import { CitySelectScreen } from './screens/CitySelectScreen';
import { NotificationsScreen } from './screens/NotificationsScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { AddPostScreen } from './screens/AddPostScreen';
import { AnimatePresence } from 'framer-motion';

function AppContent() {
  const { navStack } = useNavigation();
  const currentScreen = navStack[navStack.length - 1];

  return (
    <div className="w-full h-full bg-black sm:p-4 flex items-center justify-center">
      {/* Phone Mockup Container */}
      <div className="w-full h-full sm:w-[390px] sm:h-[844px] sm:rounded-[3rem] bg-white relative overflow-hidden shadow-2xl sm:border-[8px] border-gray-900">
        
        {/* Dynamic Island / Notch placeholder for desktop view */}
        <div className="hidden sm:block absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-gray-900 rounded-b-3xl z-[100]" />

        {/* Screen Content */}
        <div className="relative w-full h-full">
          <AnimatePresence mode="popLayout">
            {navStack.map((frame, index) => {
              // Only render the top screen and the one right below it for transitions
              if (index < navStack.length - 2) return null;
              
              const isTop = index === navStack.length - 1;
              
              return (
                <div 
                  key={`${frame.screen}-${index}`} 
                  className="absolute inset-0"
                  style={{ zIndex: index, display: isTop || index === navStack.length - 2 ? 'block' : 'none' }}
                >
                  {frame.screen === 'Home' && <HomeScreen />}
                  {frame.screen === 'BusinessDetail' && <BusinessDetailScreen {...frame.props} />}
                  {frame.screen === 'StoryViewer' && <StoryViewerScreen {...frame.props} />}
                  {frame.screen === 'Search' && <SearchScreen />}
                  {frame.screen === 'CitySelect' && <CitySelectScreen />}
                  {frame.screen === 'Notifications' && <NotificationsScreen />}
                  {frame.screen === 'Profile' && <ProfileScreen />}
                  {frame.screen === 'AddPost' && <AddPostScreen />}
                </div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Bottom Navigation (Hidden on certain screens) */}
        {!['StoryViewer', 'AddPost', 'CitySelect'].includes(currentScreen.screen) && (
          <BottomNav />
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <NavigationProvider>
      <AppContent />
    </NavigationProvider>
  );
}
