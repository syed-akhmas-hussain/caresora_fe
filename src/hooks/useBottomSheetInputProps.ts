// hooks/useBottomSheetInputProps.ts
import { useBottomSheetInternal } from '@gorhom/bottom-sheet';
import { useCallback } from 'react';

export const useBottomSheetInputProps = (enabled?: boolean) => {
  // `true` = don't throw when there's no sheet above us
  const sheet = useBottomSheetInternal(true);

  const onFocus = useCallback(
    (e: any) => {
      sheet?.animatedKeyboardState.set(state => ({
        ...state,
        target: e.nativeEvent.target,
      }));
    },
    [sheet],
  );

  const onBlur = useCallback(() => {
    sheet?.animatedKeyboardState.set(state => ({
      ...state,
      target: undefined,
    }));
  }, [sheet]);

  return enabled && sheet ? { onFocus, onBlur } : {};
};
