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
    <Card style={styles.card} onPress={() => {}}>
      <AppRow justifyContent="space-between" rowStyle={styles.fullWidth}>
        <AppRow>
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

          <AppColumn columnStyle={styles.detailsContainer}>
            <AppRow>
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

            <AppRow gap={4}>
              <AppIcon
                name="BriefcaseMedical"
                color={styles.attendanceText.color}
              />
              <AppText.Caption style={styles.shiftText}>
                {`${shift} ${personType}`}
              </AppText.Caption>
              <AppDivider orientation="vertical" />

              <AppIcon name="Clock" color={styles.attendanceText.color} />
              <AppText.Caption style={styles.shiftText}>
                {shiftTime}
              </AppText.Caption>
            </AppRow>

            <AppDivider />

            <AppRow>
              <AppIcon
                name="CalendarDays"
                color={styles.attendanceText.color}
              />
              <AppText.Caption style={styles.shiftText}>
                {`${isClockedIn ? 'Clocked In' : 'Last Out'} ${attendanceTime}`}
              </AppText.Caption>
            </AppRow>
          </AppColumn>
        </AppRow>
        {/* right icon */}
        <View style={styles.rightArrow}>
          <AppIcon name="ChevronRight" size={'xl'} />
        </View>
      </AppRow>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    alignItems: 'flex-start',
  },
  fullWidth: {
    width: '100%',
  },
  nameBadge: {
    padding: moderateScale(Sizes.sm),
    borderRadius: 999,
  },
  abbreviatedName: {
    color: Colors.status.success,
  },
  detailsContainer: {
    gap: verticalScale(Sizes._2xs),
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
});
