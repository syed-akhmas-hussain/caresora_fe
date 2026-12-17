/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { toastConfig } from '@/configs';
import { StatusBar, StyleSheet, useColorScheme } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
('react-native-safe-area-context');
import Toast from 'react-native-toast-message';

import { AppProviders } from './AppProviders';
import { RootStackNavigator } from '@/navigation';
import reactotron from 'reactotron-react-native';
import { Colors } from '@/theme';
function App() {
  const isDarkMode = useColorScheme() === 'dark';
  if (__DEV__) {
    reactotron.configure({});
  }
  return (
    <AppProviders>
      <GestureHandlerRootView style={styles.container}>
        <StatusBar
          barStyle={isDarkMode ? 'light-content' : 'dark-content'}
          backgroundColor={Colors.surface}
        />
        <RootStackNavigator />
        <Toast config={toastConfig} />
      </GestureHandlerRootView>
    </AppProviders>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
