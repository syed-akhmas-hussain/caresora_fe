import { AppTabParamList } from '@/navigation/types';
import { createNavigationContainerRef } from '@react-navigation/native';

export const navigationRef = createNavigationContainerRef<AppTabParamList>();
const navigate = (
  name: keyof AppTabParamList,
  params?: AppTabParamList[keyof AppTabParamList],
) => {
  if (navigationRef.isReady()) navigationRef.navigate(name, params);
};
export const RefNavigator = {
  navigate,
};
