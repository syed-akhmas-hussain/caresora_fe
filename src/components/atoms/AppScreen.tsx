import { KEYBOARD_CONFIG } from '@/configs';
import { isIos } from '@/utils';
import { ReactNode } from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import {
  KeyboardAvoidingView,
  KeyboardAwareScrollView,
  KeyboardChatScrollView,
  KeyboardStickyView,
} from 'react-native-keyboard-controller';
type AppScreenVariants =
  | {
      scrollable: true;
      isChat?: never;
      footer?: never;
    }
  | {
      scrollable?: never;
      isChat: true;
      footer?: never;
    }
  | {
      scrollable?: never;
      isChat?: never;
      footer: ReactNode;
    }
  | {
      scrollable?: false;
      isChat?: false;
      footer?: false;
    };
type AppScreen = AppScreenVariants & {
  children: ReactNode;
  contentContainerStyle?: StyleProp<ViewStyle>;
  containerStyle?: StyleProp<ViewStyle>;
};
export const AppScreen = ({
  children,
  containerStyle,
  contentContainerStyle,
  scrollable,
  isChat,
  footer,
}: AppScreen) => {
  if (scrollable) {
    return (
      <KeyboardAwareScrollView
        bottomOffset={KEYBOARD_CONFIG.bottomOffset}
        extraKeyboardSpace={KEYBOARD_CONFIG.extraKeyboardSpace}
        contentContainerStyle={[styles.contentContainer, contentContainerStyle]}
        style={[styles.container, containerStyle]}
      >
        {children}
      </KeyboardAwareScrollView>
    );
  }

  if (isChat) {
    return (
      <KeyboardChatScrollView
        contentContainerStyle={[styles.contentContainer, contentContainerStyle]}
        style={[styles.container, containerStyle]}
      >
        {children}
      </KeyboardChatScrollView>
    );
  }

  if (footer) {
    return (
      <KeyboardAvoidingView
        behavior={isIos ? 'padding' : 'height'}
        style={[styles.container, containerStyle]}
      >
        {children}
        <View style={containerStyle}>{children}</View>
        <KeyboardStickyView>{footer}</KeyboardStickyView>
      </KeyboardAvoidingView>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={isIos ? 'padding' : 'height'}
      style={[styles.container, containerStyle]}
    >
      {children}
    </KeyboardAvoidingView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    flexGrow: 1,
  },
});
