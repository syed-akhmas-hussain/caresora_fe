import BottomSheet, {
  BottomSheetProps,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import { forwardRef } from 'react';
import { StyleProp, ViewStyle } from 'react-native';

export interface AppBottomSheetProps extends BottomSheetProps {
  contentContainerStyle?: StyleProp<ViewStyle>;
}
export const AppBottomSheet = forwardRef<BottomSheet, AppBottomSheetProps>(
  (
    {
      children,
      contentContainerStyle,
      snapPoints = ['26%', '52%', '78%'],
      index = -1,
      enablePanDownToClose = true,
      ...bottomSheetProps
    },
    ref,
  ) => {
    return (
      <BottomSheet
        ref={ref}
        snapPoints={snapPoints}
        index={index}
        enablePanDownToClose={enablePanDownToClose}
        {...bottomSheetProps}
      >
        <BottomSheetView style={contentContainerStyle}>
          {children}
        </BottomSheetView>
      </BottomSheet>
    );
  },
);
