import {
  BottomTabBarProps,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import { APP_TAB_SCREENS, AppTabParamList } from '../types/AppTabParamList';
import { TabBar } from './components/TabBar';
import { Inventory } from '@/screens/inventory/schema';
import { Staff } from '@/screens/staff';
import { Finance } from '@/screens/finance';
import { Settings } from '@/screens/settings';
import { LOG_BOOK_STACK_SCREENS, LogBookStack } from './LogBookStack';
import { TabAppHeader } from '@/components/layout';

const AppBottomTab = createBottomTabNavigator<AppTabParamList>();

export const AppTabNavigator = () => {
  const renderTabBar = (props: BottomTabBarProps) => <TabBar {...props} />;
  return (
    <AppBottomTab.Navigator
      initialRouteName={LOG_BOOK_STACK_SCREENS.LOG_BOOK}
      tabBar={renderTabBar}
      screenOptions={{
        header: props => <TabAppHeader {...props} />,
      }}
    >
      <AppBottomTab.Screen
        name={LOG_BOOK_STACK_SCREENS.LOG_BOOK}
        component={LogBookStack}
        options={{
          headerShown: false,
        }}
      />

      <AppBottomTab.Screen
        name={APP_TAB_SCREENS.INVENTORY}
        component={Inventory}
      />
      <AppBottomTab.Screen name={APP_TAB_SCREENS.STAFF} component={Staff} />
      <AppBottomTab.Screen name={APP_TAB_SCREENS.FINANCE} component={Finance} />
      <AppBottomTab.Screen
        name={APP_TAB_SCREENS.SETTINGS}
        component={Settings}
      />
    </AppBottomTab.Navigator>
  );
};
