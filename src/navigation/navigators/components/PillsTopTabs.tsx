import { AppButton, AppColumn, AppRow } from '@/components/atoms';
import { FilterProps, Filters } from '@/components/molecules/common';
import { Colors, moderateScale, Sizes } from '@/theme';
import { BlurView } from '@react-native-community/blur';
import { ReactNode } from 'react';
import { StyleSheet } from 'react-native';

export type PillTabProps<T> = {
  tabs: readonly T[];
  value: T;
  onChange: (t: T) => void;
  pillHeaderComponent?: ReactNode;
  btnTitle?: string;
  onBtnPress?: () => void;
} & FilterProps;
export const PillTabs = <T extends string>({
  tabs,
  value,
  onChange,
  pillHeaderComponent,
  btnTitle,
  onBtnPress,
  openBottomSheet,
  closeBottomSheet,
  onSearchSubmit,
}: PillTabProps<T>) => {
  const filterProps = {
    openBottomSheet,
    closeBottomSheet,
    onSearchSubmit,
  };
  return (
    <AppColumn columnStyle={styles.columnStyle}>
      <BlurView
        style={styles.absolute}
        blurType="light"
        blurAmount={2}
        reducedTransparencyFallbackColor="white"
      />
      {pillHeaderComponent}
      <AppRow justifyContent="space-between" rowStyle={styles.pillContainer}>
        <AppRow rowStyle={styles.pillBar}>
          {tabs.map(t => {
            const active = t === value;
            return (
              <AppButton
                key={t}
                onPress={() => onChange(t)}
                style={[
                  styles.pill,
                  active ? styles.pillActive : styles.pillUnactive,
                ]}
                title={t}
                textStyle={
                  active ? styles.pillTextActive : styles.pillTextUnactive
                }
              />
            );
          })}
        </AppRow>
        {btnTitle && (
          <AppButton
            title={`+ ${btnTitle}`}
            onPress={onBtnPress}
            style={styles.pill}
            textStyle={styles.btnText}
          />
        )}
      </AppRow>
      <Filters {...filterProps} />
    </AppColumn>
  );
};

const styles = StyleSheet.create({
  columnStyle: {
    alignItems: 'flex-start',
  },
  pillContainer: {
    width: '100%',
  },
  pillBar: {
    flexDirection: 'row',
    gap: moderateScale(Sizes._2xs),
    paddingVertical: moderateScale(Sizes.xs),
  },
  pill: {
    paddingHorizontal: moderateScale(Sizes.sm),
    paddingVertical: moderateScale(Sizes.xs),
    borderRadius: 999,
    borderWidth: 1,
    borderColor: Colors.border.strong,
  },
  pillActive: { backgroundColor: Colors.badge.primary.background },
  pillTextActive: { color: Colors.badge.primary.text },
  pillUnactive: { backgroundColor: Colors.surface },
  pillTextUnactive: { color: Colors.text.primary },
  btnText: { fontWeight: 'bold' },
  absolute: StyleSheet.absoluteFill,
});
