import { IconName } from '@/assets/Icons/svg';
import {
  AppColumn,
  AppIconButton,
  AppIconButtonProps,
  AppPressableProps,
  AppRow,
  AppText,
} from '@/components/atoms';
import { Card } from '@/components/molecules/common';
import { Colors, moderateScale, Sizes } from '@/theme';
import { ReactNode } from 'react';
import { StyleSheet } from 'react-native';

export type PatientDetailCardProps = {
  btnConfig?: AppIconButtonProps;
  itemName: string;
  itemDescriptiveChild?: ReactNode;
  rightIcon?: IconName;
  leftIcon?: IconName;
  onPressOfRightIcon?: AppPressableProps['onPress'];
};
export const PatientDetailCard = ({
  btnConfig,
  itemName,
  itemDescriptiveChild,
  rightIcon,
  onPressOfRightIcon,
  leftIcon = 'Allergy',
}: PatientDetailCardProps) => {
  return (
    <Card btnConfig={btnConfig}>
      <AppRow justifyContent="space-between" fullWidth>
        <AppRow justifyContent="flex-start">
          <AppIconButton
            iconName={leftIcon}
            style={styles.leftIcon}
            iconColor={Colors.badge.error.text}
            borderless
          />
          <AppColumn columnStyle={styles.columnStyle}>
            <AppText.SectionHeading>{itemName}</AppText.SectionHeading>
            {itemDescriptiveChild}
          </AppColumn>
        </AppRow>
        {rightIcon && (
          <AppIconButton
            iconName={rightIcon}
            onPress={onPressOfRightIcon}
            borderless
          />
        )}
      </AppRow>
    </Card>
  );
};

const styles = StyleSheet.create({
  leftIcon: {
    backgroundColor: Colors.badge.error.background,
    borderRadius: 999,
    padding: moderateScale(Sizes.lg),
  },
  columnStyle: {
    gap: Sizes._2xs,
    alignItems: 'flex-start',
  },
});
