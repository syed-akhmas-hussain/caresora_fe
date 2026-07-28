import React, { forwardRef, ReactNode } from 'react';
import { StyleProp, StyleSheet, TextStyle, View } from 'react-native';
import { type BaseToastProps } from 'react-native-toast-message';
import AppPressable, { type AppPressableProps } from './AppPressable';
import { ToastTypes } from '@/configs/toast';
import { Colors, moderateScale, scale, Sizes, verticalScale } from '@/theme';
import { BlurView } from '@react-native-community/blur';
import { AppText } from './AppText';
import { AppIcon } from './AppIcon';

export type AppToastProps = BaseToastProps & {
  leftIcon?: ReactNode;
  rigtIcon?: ReactNode;
  text1Style?: StyleProp<TextStyle>;
  text2Style?: StyleProp<TextStyle>;
  toastType?: ToastTypes;
} & Omit<AppPressableProps, 'containerStyle'>;
export const AppToast = forwardRef<View, AppToastProps>(
  (
    {
      text1,
      text2,
      text1Style,
      text2Style,
      toastType = ToastTypes.SUCCESS,
      pressedOpacity,
      onPress,
      style,
    },
    ref,
  ) => {
    const resolvedToast = (() => {
      switch (toastType) {
        case ToastTypes.SUCCESS:
          return {
            color: Colors.success.c900,
            heading: text1 ?? ToastTypes.SUCCESS,
            body: text2 ?? ToastTypes.SUCCESS,
            icon: <AppIcon name="CircleCheck" size={moderateScale(Sizes.xl)} />,
          };
        case ToastTypes.ERROR:
          return {
            color: Colors.error.c900,
            heading: text1 ?? ToastTypes.ERROR,
            body: text2 ?? ToastTypes.ERROR,
            icon: <AppIcon name="Error" size={moderateScale(Sizes.xl)} />,
          };
        case ToastTypes.WARNING:
          return {
            color: Colors.warning.c600,
            heading: text1 ?? ToastTypes.WARNING,
            body: text2 ?? ToastTypes.WARNING,
            icon: <AppIcon name="Warning" size={moderateScale(Sizes.xl)} />,
          };
        default:
          return {
            color: Colors.primary.c700,
            heading: text1 ?? ToastTypes.INFO,
            body: text2 ?? ToastTypes.INFO,
            icon: <AppIcon name="Info" size={moderateScale(Sizes.xl)} />,
          };
      }
    })();
    return (
      <AppPressable
        ref={ref}
        pressedOpacity={pressedOpacity}
        disabled={!onPress}
        containerStyle={styles.wrapper}
        style={state =>
          typeof style === 'function'
            ? [styles.container, style(state)]
            : [styles.container, style]
        }
      >
        <View
          style={[
            styles.glassContainer,
            {
              borderColor: `${resolvedToast.color}80`,
            },
          ]}
        >
          <BlurView
            style={StyleSheet.absoluteFill}
            blurType="dark"
            blurAmount={20}
          />

          <View
            pointerEvents="none"
            style={[
              StyleSheet.absoluteFill,
              {
                backgroundColor: `${resolvedToast.color}CC`,
              },
            ]}
          />
          {resolvedToast.icon}
          <View style={styles.content}>
            <AppText.Title style={text1Style}>
              {resolvedToast.heading}
            </AppText.Title>
            <AppText.Body style={text2Style}>{resolvedToast.body}</AppText.Body>
          </View>
        </View>
      </AppPressable>
    );
  },
);
AppToast.displayName = 'Apptoast';
const styles = StyleSheet.create({
  wrapper: {
    width: '80%',
    maxWidth: scale(400),
    overflow: 'hidden',
  },

  container: {
    width: '100%',
  },

  glassContainer: {
    minHeight: scale(Sizes._7xl * 1.25),
    width: '100%',
    borderRadius: scale(Sizes._2xl),
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: scale(Sizes.md),
  },

  content: {
    paddingHorizontal: scale(Sizes.sm),
    paddingVertical: verticalScale(Sizes.xs),
  },
});
