import {
  AppBadge,
  AppColumn,
  AppDivider,
  AppIconButton,
  AppRow,
  AppText,
} from '@/components/atoms';
import { Colors, moderateScale, Sizes } from '@/theme';
import { StyleSheet } from 'react-native';
import { InventoryCardProps } from './types';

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

export const InventoryCard = ({
  category,
  name,
  minThreshold,
  quantity,
  unit,
}: InventoryCardProps) => {
  const stockText = quantity < minThreshold ? 'Low Stock' : 'In Stock';
  return (
    <AppColumn columnStyle={styles.container}>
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

      <AppRow
        justifyContent="space-between"
        rowStyle={[styles.fullWidth, styles.belowDivider]}
      >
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
    </AppColumn>
  );
};
const styles = StyleSheet.create({
  fullWidth: {
    width: '100%',
  },
  container: {
    backgroundColor: Colors.surface,
    padding: moderateScale(Sizes.sm),
    borderRadius: moderateScale(Sizes.md),
    borderColor: Colors.border.strong,
    borderWidth: moderateScale(1),
  },
  aboveDivider: {
    alignItems: 'flex-start',
  },
  belowDivider: {},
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
