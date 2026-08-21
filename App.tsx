/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { BottomSheetContent } from '@/bottom-sheets/SampleBottomSheet';
import { AppScreen, AppText } from '@/components/atoms';
import { toastConfig } from '@/configs';
import { useAppBottomSheet } from '@/hooks/useAppBottomSheet';
import { queryClient } from '@/services/api/queryClient';
import { NewAppScreen } from '@react-native/new-app-screen';
import { QueryClientProvider } from '@tanstack/react-query';
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';
import { KeyboardProvider } from 'react-native-keyboard-controller';

import { LoginForm } from '@/components/molecules/form/SampleForm';
function App() {
  const isDarkMode = useColorScheme() === 'dark';
  if (__DEV__) {
    require('./ReactotronConfig');
  }
  const { BottomSheet } = useAppBottomSheet({
    children: <BottomSheetContent />,
  });

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <KeyboardProvider>
          <GestureHandlerRootView style={{ flex: 1 }}>
            <StatusBar
              barStyle={isDarkMode ? 'light-content' : 'dark-content'}
            />
            <AppScreen scrollable>
              <AppText.Body>Hello 1</AppText.Body>
              <LoginForm />
              <Toast config={toastConfig} />
            </AppScreen>

            {BottomSheet}
          </GestureHandlerRootView>
        </KeyboardProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <NewAppScreen
        templateFileName="App.tsx"
        safeAreaInsets={safeAreaInsets}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
