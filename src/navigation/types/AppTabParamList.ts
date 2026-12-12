import { LOG_BOOK_STACK_SCREENS, LogBookStackParamList } from '../navigators';
import { NavigatorScreenParams } from '@react-navigation/native';

export enum APP_TAB_SCREENS {
  INVENTORY = 'Inventory',
  STAFF = 'Staff',
  FINANCE = 'Finance',
  SETTINGS = 'Settings',
}

export type AppTabParamList = Record<APP_TAB_SCREENS, undefined> & {
  [LOG_BOOK_STACK_SCREENS.LOG_BOOK]: NavigatorScreenParams<LogBookStackParamList>;
};
