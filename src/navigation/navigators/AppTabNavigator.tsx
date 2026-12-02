import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { AppTabParamList, BottomTabNames } from '../types/AppTabParamList';
import { TabBar } from './components/TabBar';
import { LogBook } from '@/screens/log-book';
import { Inventory } from '@/screens/inventory';
import { Staff } from '@/screens/staff';
import { Finance } from '@/screens/finance';
import { Settings } from '@/screens/settings';
import { ComponentType } from 'react';

const AppBottomTab = createBottomTabNavigator<AppTabParamList>();

const screenMap: Record<BottomTabNames, ComponentType> = {
  LogBook,
  Inventory,
  Staff,
  Finance,
  Settings,
} as const;

export const AppTabNavigator = () => {
  return (
    <AppBottomTab.Navigator
      initialRouteName="Finance"
      tabBar={props => <TabBar {...props} />}
    >
      {Object.entries(screenMap).map(([name, component]) => (
        <AppBottomTab.Screen
          key={name}
          name={name as BottomTabNames}
          component={component}
        />
      ))}
    </AppBottomTab.Navigator>
  );
};
