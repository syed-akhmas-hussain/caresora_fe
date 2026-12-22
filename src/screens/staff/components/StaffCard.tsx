import {
  AppBadge,
  AppColumn,
  AppDivider,
  AppIcon,
  AppRow,
  AppText,
} from '@/components/atoms';
import { Card } from '@/components/molecules/common';
import { Colors, moderateScale, scale, Sizes, verticalScale } from '@/theme';
import { getFirstLetter } from '@/utils/utils';
import { StyleSheet, View } from 'react-native';
import { StaffCardProps } from './types';

export const StaffCard = ({
  name,
  shift,
  personType,
  shiftTime,
  status: { isClockedIn, attendanceTime },
}: StaffCardProps) => {
  const nameBadgeColors = isClockedIn
    ? {
        backgroundColor: Colors.badge.primary.background,
        borderColor: Colors.badge.primary.border,
        color: Colors.badge.primary.text,
      }
    : {
        backgroundColor: Colors.badge.neutral.background,
        borderColor: Colors.badge.neutral.border,
        color: Colors.badge.neutral.text,
      };

  return (
    <Card style={[styles.card, styles.stretch]}>
      <AppRow
        justifyContent="space-between"
        rowStyle={[styles.fullWidth, styles.stretch]}
      >
        <View
          style={[
            styles.nameBadge,
            {
              backgroundColor: nameBadgeColors.backgroundColor,
              borderColor: nameBadgeColors.borderColor,
            },
          ]}
        >
          <AppText.SectionHeading
            style={[styles.abbreviatedName, { color: nameBadgeColors.color }]}
          >
            {getFirstLetter(name)}
          </AppText.SectionHeading>
        </View>

        <AppColumn columnStyle={[styles.detailsContainer, styles.stretch]}>
          <AppRow rowStyle={styles.stretch} justifyContent="space-between">
            <AppText.SectionHeading style={styles.nameText}>
              {name}
            </AppText.SectionHeading>

            <AppBadge
              style={[
                {
                  backgroundColor: nameBadgeColors.backgroundColor,
                  borderColor: nameBadgeColors.borderColor,
                },
              ]}
              textColor={nameBadgeColors.color}
            >
              {isClockedIn ? 'On Duty' : 'Off Duty'}
            </AppBadge>
          </AppRow>

          <AppRow rowStyle={styles.metaRow}>
            <AppRow rowStyle={styles.metaItem}>
              <AppIcon
                name="BriefcaseMedical"
                color={styles.attendanceText.color}
              />
              <AppText.Caption style={styles.shiftText}>
                {`${shift} ${personType}`}
              </AppText.Caption>
            </AppRow>
            <AppRow gap={4} rowStyle={styles.metaItem}>
              <AppIcon name="Clock" color={styles.attendanceText.color} />
              <AppText.Caption style={styles.shiftText}>
                {shiftTime}
              </AppText.Caption>
            </AppRow>
          </AppRow>

          <AppDivider />

          <AppRow justifyContent="space-evenly" rowStyle={styles.rowStart}>
            <AppIcon name="CalendarDays" color={styles.attendanceText.color} />
            <AppText.Caption style={styles.shiftText}>
              {`${isClockedIn ? 'Clocked In' : 'Last Out'} ${attendanceTime}`}
            </AppText.Caption>
          </AppRow>
        </AppColumn>
      </AppRow>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    gap: 1,
    flexWrap: 'wrap',
  },
  fullWidth: {
    justifyContent: 'space-evenly',
  },
  nameBadge: {
    padding: moderateScale(Sizes.sm),
    borderRadius: 999,
    flexShrink: 1,
  },
  abbreviatedName: {
    color: Colors.status.success,
  },
  detailsContainer: {
    gap: verticalScale(Sizes._2xs),
    flex: 1,
    flexWrap: 'wrap',
  },
  nameText: {
    fontWeight: 'bold',
  },
  shiftText: {},
  attendanceText: {
    color: Colors.text.tertiary,
  },
  clockOutButton: {
    backgroundColor: Colors.badge.error.background,
    borderColor: Colors.badge.error.border,
  },
  clockOutBtnPadding: {
    paddingHorizontal: scale(Sizes.sm),
    paddingVertical: verticalScale(Sizes.xs),
  },
  clockOutButtonText: {
    color: Colors.badge.error.text,
  },
  rightArrow: {
    backgroundColor: Colors.text.disabled,
    borderRadius: 999,
    padding: moderateScale(Sizes._2xs),
  },
  stretch: {
    alignSelf: 'stretch',
  },
  metaRow: { flexWrap: 'wrap', gap: verticalScale(Sizes._2xs) },
  metaItem: { flexShrink: 1 },
  rowStart: {
    alignSelf: 'flex-start',
  },
});
