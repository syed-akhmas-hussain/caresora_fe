import { StyleSheet } from 'react-native';
import {
  AppBadge,
  AppIconButtonProps,
  AppRow,
  AppText,
} from '@/components/atoms';
import { Colors, moderateScale, Sizes } from '@/theme';
import { LogCardProps, VITAL_LABELS } from './types';
import { Card } from '@/components/molecules/common';
import { memo } from 'react';

const badgeColorMap = {
  Vitals: {
    backgroundColor: Colors.badge.primary.background,
    color: Colors.badge.primary.text,
  },
  Medication: {
    backgroundColor: Colors.badge.info.background,
    color: Colors.badge.info.text,
  },
} as const;

export const getVitalSuffix = (label: string) => {
  switch (label) {
    case VITAL_LABELS.SYSTOLIC:
    case VITAL_LABELS.DIASTOLIC:
      return ' mmHg';
    case VITAL_LABELS.TEMP:
      return ' °F';
    case VITAL_LABELS.SPO2:
      return ' %';
    case VITAL_LABELS.PULSE:
      return ' bpm';
    default:
      return '';
  }
};

export const LogCard = memo(({ item, onPress }: LogCardProps) => {
  const btnConfig: AppIconButtonProps = {
    onPress: () => onPress(item),
    iconName: 'Edit',
    iconSize: 16,
    iconShape: 'circle',
  };

  const { type, author, timestamp, description, vitals = [] } = item;

  return (
    <Card btnConfig={btnConfig}>
      <AppRow
        justifyContent="space-between"
        rowStyle={[styles.header, styles.vitals]}
      >
        <AppRow rowStyle={styles.vitals}>
          <AppBadge
            color={badgeColorMap[type]?.backgroundColor}
            textColor={badgeColorMap[type]?.color}
          >
            {type}
          </AppBadge>

          <AppText.Caption>
            by <AppText.Caption>{author}</AppText.Caption>
          </AppText.Caption>
        </AppRow>

        <AppText.Caption>{timestamp}</AppText.Caption>
      </AppRow>

      <AppRow rowStyle={styles.vitals}>
        {vitals.map(({ label, value }) => (
          <AppBadge
            color={Colors.badge.neutral.background}
            textColor={Colors.badge.neutral.text}
            style={styles.vitalBadge}
            key={label}
          >
            {`${label}: ${value}${getVitalSuffix(label)}`}
          </AppBadge>
        ))}
      </AppRow>

      {description && (
        <AppRow rowStyle={styles.note}>
          <AppText.Title>{description}</AppText.Title>
        </AppRow>
      )}
    </Card>
  );
});

const styles = StyleSheet.create({
  header: {
    width: '100%',
  },
  vitals: {
    flexWrap: 'wrap',
    flexShrink: 1,
  },
  vitalBadge: {
    borderRadius: moderateScale(Sizes.xs),
  },
  note: {
    alignSelf: 'flex-start',
  },
});
