import { useAuthState } from '@/services/api/hooks/useAuthState';
import { AuthStack } from './navigators/AuthStack';
import { AppTabNavigator } from './navigators/AppTabNavigator';

export const RootStackNavigator = () => {
  const { isAuthenticated } = useAuthState();
  return isAuthenticated ? <AppTabNavigator /> : <AuthStack />;
};
