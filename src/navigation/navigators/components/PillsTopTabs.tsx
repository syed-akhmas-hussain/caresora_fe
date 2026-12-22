import { AppButton, AppRow } from '@/components/atoms';
import { Colors, moderateScale, Sizes } from '@/theme';
import { ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import { FilterHeader, FilterHeaderProps } from './FilterHeader';

export type PillTabProps<T> = {
  tabs?: readonly T[];
  value?: T;
  onChange?: (t: T) => void;
  btnTitle?: string;
  onBtnPress?: () => void;
  pillHeaderComponent?: ReactNode;
} & FilterHeaderProps;

export const PillTabs = <T extends string>({
  tabs,
  value,
  onChange,
  btnTitle,
  onBtnPress,
  pillHeaderComponent,
  children,
  ...filterProps
}: PillTabProps<T>) => {
  return (
    <FilterHeader {...filterProps}>
      {pillHeaderComponent}
      {children}

      <AppRow justifyContent="space-between" rowStyle={styles.pillContainer}>
        <AppRow rowStyle={styles.pillBar}>
          {tabs?.map((t: T) => {
            const active = t === value;

            return (
              <AppButton
                key={t}
                onPress={() => onChange?.(t)}
                style={[
                  styles.pill,
                  active ? styles.pillActive : styles.pillUnactive,
                ]}
                title={t}
                textStyle={[
                  active ? styles.pillTextActive : styles.pillTextUnactive,
                  styles.textSize,
                ]}
              />
            );
          })}
        </AppRow>

        {btnTitle && (
          <AppButton
            title={`+ ${btnTitle}`}
            onPress={onBtnPress}
            style={styles.pill}
            textStyle={[styles.btnText, styles.textSize]}
          />
        )}
      </AppRow>
    </FilterHeader>
  );
};

const styles = StyleSheet.create({
  pillContainer: {
    width: '100%',
    flexWrap: 'wrap',
    gap: 'auto',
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
    alignSelf: 'flex-end',
  },
  pillActive: {
    backgroundColor: Colors.badge.primary.background,
  },
  pillTextActive: {
    color: Colors.badge.primary.text,
  },
  pillUnactive: {
    backgroundColor: Colors.surface,
  },
  pillTextUnactive: {
    color: Colors.text.primary,
  },
  btnText: {
    fontWeight: 'bold',
  },
  textSize: {
    fontSize: moderateScale(Sizes.sm),
  },
});
