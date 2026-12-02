import { AppButton, AppColumn, AppRow } from '@/components/atoms';
import { Colors, moderateScale, Sizes } from '@/theme';
import { appendOpacity } from '@/utils/utils';
import { ReactNode } from 'react';
import { StyleSheet } from 'react-native';

export type PillTabProps<T> = {
  tabs: readonly T[];
  value: T;
  onChange: (t: T) => void;
  pillHeaderComponent?: ReactNode;
};
export const PillTabs = <T extends string>({
  tabs,
  value,
  onChange,
  pillHeaderComponent,
}: PillTabProps<T>) => (
  <AppColumn columnStyle={styles.columnStyle}>
    {pillHeaderComponent}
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
            textStyle={active ? styles.pillTextActive : styles.pillTextUnactive}
          />
        );
      })}
    </AppRow>
  </AppColumn>
);

const styles = StyleSheet.create({
  columnStyle: {
    backgroundColor: appendOpacity(Colors.background, 0.9), // sticky row needs an opaque bg, or logs show through
    alignItems: 'flex-start',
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
});
