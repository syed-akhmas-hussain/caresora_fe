import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetBackdropProps,
  BottomSheetProps,
  BottomSheetScrollView,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import { forwardRef, useCallback } from 'react';
import { StyleProp, StyleSheet, ViewStyle } from 'react-native';
import { moderateScale, Radius, Sizes, verticalScale } from '@/theme';
import { TAB_BAR_CONFIGS } from '@/configs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useKeyboardState } from 'react-native-keyboard-controller';

export type AppBottomSheetProps = BottomSheetProps & {
  bottomSheetContainerStyle?: StyleProp<ViewStyle>;
  scrollable?: boolean;
};
export const AppBottomSheet = forwardRef<BottomSheet, AppBottomSheetProps>(
  (
    {
      children,
      bottomSheetContainerStyle,
      scrollable = false,
      index = -1,
      enablePanDownToClose = true,
      keyboardBehavior = 'interactive',
      keyboardBlurBehavior = 'restore',
      android_keyboardInputMode = 'adjustPan',
      ...bottomSheetProps
    },
    ref,
  ) => {
    const { bottom } = useSafeAreaInsets();
    const { isVisible } = useKeyboardState();
    const bottomInset =
      bottom + TAB_BAR_CONFIGS.height + moderateScale(Sizes._2xs);

    const renderBackdrop = useCallback(
      (props: BottomSheetBackdropProps) => (
        <BottomSheetBackdrop
          {...props}
          appearsOnIndex={0}
          disappearsOnIndex={-1}
          pressBehavior="close"
          opacity={0.1}
        />
      ),
      [],
    );

    const containerStyle = [
      styles.contentContainer,
      {
        paddingBottom: isVisible ? 0 : bottomInset,
      },
      bottomSheetContainerStyle,
    ];

    const Container = scrollable ? (
      <BottomSheetScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        keyboardDismissMode="interactive"
        contentContainerStyle={containerStyle}
      >
        {children}
      </BottomSheetScrollView>
    ) : (
      <BottomSheetView style={containerStyle}>{children}</BottomSheetView>
    );

    return (
      <BottomSheet
        ref={ref}
        index={index}
        enablePanDownToClose={enablePanDownToClose}
        keyboardBehavior={keyboardBehavior}
        keyboardBlurBehavior={keyboardBlurBehavior}
        android_keyboardInputMode={android_keyboardInputMode}
        style={styles.bottomSheet}
        enableDynamicSizing
        backdropComponent={renderBackdrop}
        {...bottomSheetProps}
      >
        {Container}
      </BottomSheet>
    );
  },
);

const styles = StyleSheet.create({
  bottomSheet: {
    borderTopRightRadius: Radius.md,
    borderTopLeftRadius: Radius.md,
    // borderTopWidth: 1,
  },
  contentContainer: {
    gap: verticalScale(Sizes.lg),
    paddingHorizontal: moderateScale(Sizes._2xs),
    paddingTop: moderateScale(Sizes.sm),
    //if u add padding , then it will effect other screens
  },
});
