import { Sizes } from '@/theme';
import { createContext, ReactNode } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const TabBarHeightContext = createContext<
  | {
      tabBarHeight: number;
    }
  | undefined
>(undefined);

export const TabBarHeightProvider = ({ children }: { children: ReactNode }) => {
  const { bottom } = useSafeAreaInsets();
  const tabBarHeight = Sizes._7xl + Sizes.sm + bottom;
  return (
    <TabBarHeightContext.Provider value={{ tabBarHeight }}>
      {children}
    </TabBarHeightContext.Provider>
  );
};

import { useContext } from 'react';

export const useTabBarHeight = () => {
  const context = useContext(TabBarHeightContext);

  if (!context) {
    throw new Error('useTabBarHeight must be used within TabBarHeightProvider');
  }

  return context.tabBarHeight;
};
