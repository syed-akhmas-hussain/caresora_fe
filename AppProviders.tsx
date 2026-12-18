import { queryClient } from '@/services/api/queryClient';
import { QueryClientProvider } from '@tanstack/react-query';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { NavigationContainer } from '@react-navigation/native';
import { navigationRef } from '@/services/navigation/navigator';
import { TabBarHeightProvider } from '@/hooks/useTabBarHeight';
import { useEffect, useState } from 'react';
import BootSplash from 'react-native-bootsplash';
import { SplashScreen } from '@/components/molecules/common';

type AppProvidersProps = {
  children: React.JSX.Element;
};
export const AppProviders = ({ children }: AppProvidersProps) => {
  const [appStatus, setAppStatus] = useState({
    isReady: false,
    showSplash: true,
  });
  const initApp = async () => {};
  useEffect(() => {
    const init = async () => {
      try {
        await initApp();
      } finally {
        setAppStatus(prev => ({ ...prev, isReady: true }));
      }
    };

    init();
  }, []);

  useEffect(() => {
    if (appStatus.isReady) BootSplash.hide({ fade: true });
  }, [appStatus.isReady]);

  const Content = !appStatus.isReady ? null : appStatus.showSplash ? (
    <SplashScreen
      onAnimationComplete={() =>
        setAppStatus(prev => ({ ...prev, showSplash: false }))
      }
    />
  ) : (
    children
  );

  if (__DEV__) require('./ReactotronConfig');

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <KeyboardProvider>
          <NavigationContainer ref={navigationRef}>
            <TabBarHeightProvider>{Content}</TabBarHeightProvider>
          </NavigationContainer>
        </KeyboardProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
};
