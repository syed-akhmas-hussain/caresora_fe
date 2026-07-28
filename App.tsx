/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { AppButton } from '@/components/atoms';
import { toastConfig, ToastTypes } from '@/configs/toast';
import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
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
        {/* <AppText.Body>Hello</AppText.Body> */}
        {/* <AppBadge variant='soft' /> */}
        {/* <AppChip label="Cricket" variant="outline" />
        <AppSwitch /> */}
        {/* <AppToast toastType={ToastTypes.SUCCESS} /> */}
        <AppButton
          title="Show Toast"
          onPress={() =>
            Toast.show({
              type: ToastTypes.WARNING,
              text1: 'h11111111111111111111',
              text2: 'hlloooooooooooooooooooooooooooooooo',
            })
          }
        />
        <Toast config={toastConfig} />
      </View>
      {/* <AppContent /> */}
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
