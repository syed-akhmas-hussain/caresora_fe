/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { BottomSheetContent } from '@/bottom-sheets/SampleBottomSheet';
import { AppText } from '@/components/atoms';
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
import { APasswordInput } from '@/components/molecules/inputs/text/APasswordInput';
function App() {
  const isDarkMode = useColorScheme() === 'dark';
  if (__DEV__) {
    require('./ReactotronConfig');
  }
  const { BottomSheet, snapToIndex, closeBottomSheet } = useAppBottomSheet({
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
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: '#ffffff',
              }}
            >
              {/* <AppButton title="My Buttonnnnnnnnnnnnnnnnn" /> */}
              {/* <AppImage style={{ borderColor: Colors.semantic.border, borderWidth: 1, width: "80%" }} /> */}
              {/* <AppAvatarUploader /> */}
              {/* <AppIconButton shape="circle" name="Camera" /> */}
              {/* <AppDivider /> */}
              {/* <AppLoader /> */}
              {/* <AppBadge /> */}
              <AppText.Body>Hello</AppText.Body>
              {/* <AppBadge variant='soft' /> */}
              {/* <AppChip label="Cricket" variant="outline" />
        <AppSwitch /> */}
              {/* <AppToast toastType={ToastTypes.SUCCESS} /> */}
              {/* <AppButton
                title="Show Toast"
                onPress={() =>
                  Toast.show({
                    type: ToastTypes.INFO,
                    text1: 'h11111111111111111111',
                    text2: 'hlloooooooooooooooooooooooooooooooo',
                  })
                }
              />
              <AppButton
                title="Toggle Bottom Sheet"
                onPress={() => snapToIndex(1)}
              />
              <AppButton title="hello g" /> */}
              <APasswordInput />
              <Toast config={toastConfig} />
              {BottomSheet}
            </View>
            {/* <AppContent /> */}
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
