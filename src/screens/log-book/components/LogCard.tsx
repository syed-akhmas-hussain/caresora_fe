import { StyleSheet } from 'react-native';
import { AppBadge, AppColumn, AppRow, AppText } from '@/components/atoms';
import { Colors, moderateScale, Sizes } from '@/theme';
import { LogCardProps } from './types';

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

export const LogCard = ({
  type,
  author,
  timestamp,
  description,
  vitals = [],
}: LogCardProps) => {
  console.log(vitals);
  return (
    <AppColumn columnStyle={styles.container} justifyContent="flex-start">
      <AppRow justifyContent="space-between" rowStyle={styles.header}>
        <AppRow>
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
            {`${label}: ${value}`}
          </AppBadge>
        ))}
      </AppRow>

      {description && (
        <AppRow rowStyle={styles.note}>
          <AppText.Title>{description}</AppText.Title>
        </AppRow>
      )}
    </AppColumn>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surface,
    padding: moderateScale(Sizes.sm),
    borderRadius: moderateScale(Sizes.sm),
    borderColor: Colors.border.strong,
    borderWidth: moderateScale(1),
  },
  header: {
    width: '100%',
  },
  vitals: {
    flexWrap: 'wrap',
  },
  vitalBadge: {
    borderRadius: moderateScale(Sizes.xs),
  },
  note: {
    alignSelf: 'flex-start',
  },
});
