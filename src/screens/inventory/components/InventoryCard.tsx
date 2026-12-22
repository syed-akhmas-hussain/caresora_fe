import {
  AppBadge,
  AppColumn,
  AppDivider,
  AppIconButton,
  AppIconButtonProps,
  AppRow,
  AppText,
} from '@/components/atoms';
import { Colors, moderateScale, Sizes } from '@/theme';
import { StyleSheet } from 'react-native';
import { InventoryCardProps } from './types';
import { Card } from '@/components/molecules/common';
import { memo } from 'react';

const badgeColorMap = {
  Medical: {
    backgroundColor: Colors.badge.error.background,
    color: Colors.badge.error.text,
  },
  Kitchen: {
    backgroundColor: Colors.badge.info.background,
    color: Colors.badge.info.text,
  },
  Misc: {
    backgroundColor: Colors.badge.neutral.background,
    color: Colors.badge.neutral.text,
  },
} as const;

export const InventoryCard = memo(({ item, onPress }: InventoryCardProps) => {
  const btnConfig: AppIconButtonProps = {
    onPress: () => onPress({ ...item }),
    iconName: 'Edit',
    iconSize: 16,
    iconShape: 'circle',
  };
  const { category, name, minThreshold, quantity, unit } = item;
  const stockText = quantity < minThreshold ? 'Low Stock' : 'In Stock';
  return (
    <Card btnConfig={btnConfig}>
      <AppColumn columnStyle={[styles.fullWidth, styles.aboveDivider]}>
        <AppBadge
          color={badgeColorMap[category]?.backgroundColor}
          textColor={badgeColorMap[category]?.color}
        >
          {category}
        </AppBadge>
        <AppText.SectionHeading>{name}</AppText.SectionHeading>
        <AppText.Caption>Min Treshold: {minThreshold}</AppText.Caption>
      </AppColumn>

      <AppDivider />

      <AppRow justifyContent="space-between" rowStyle={styles.fullWidth}>
        <AppText.Label>
          {stockText}: {`${quantity} ${unit}`}
        </AppText.Label>
        <AppRow>
          <AppIconButton
            iconName="Minus"
            style={[styles.commonBtn, styles.minusBtn]}
          />
          <AppIconButton
            iconName="Plus"
            style={[styles.commonBtn, styles.plusBtn]}
          />
        </AppRow>
      </AppRow>
    </Card>
  );
});
const styles = StyleSheet.create({
  fullWidth: {
    alignSelf: 'stretch',
  },
  aboveDivider: {
    alignItems: 'flex-start',
  },
  commonBtn: {
    borderRadius: moderateScale(Sizes.xs),
  },
  minusBtn: {
    backgroundColor: Colors.background,
  },
  plusBtn: {
    backgroundColor: Colors.badge.success.background,
  },
});
