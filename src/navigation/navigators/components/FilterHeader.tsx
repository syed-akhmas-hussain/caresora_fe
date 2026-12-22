import { AppColumn } from '@/components/atoms';
import { FiltersProps, Filters } from '@/components/molecules/common';
import { Colors } from '@/theme';
import { BlurView } from '@react-native-community/blur';
import { ReactNode } from 'react';
import { StyleProp, StyleSheet, ViewStyle } from 'react-native';

export type FilterHeaderProps = FiltersProps & {
  children?: ReactNode;
  columnStyle?: StyleProp<ViewStyle>;
};

export const FilterHeader = ({
  children,
  withBlur = true,
  columnStyle,
  ...filterProps
}: FilterHeaderProps) => {
  return (
    <AppColumn
      columnStyle={[
        styles.columnStyle,
        !withBlur && { backgroundColor: Colors.surface },
        columnStyle,
      ]}
    >
      {withBlur && (
        <BlurView
          style={styles.absolute}
          blurType="light"
          blurAmount={2}
          reducedTransparencyFallbackColor="white"
        />
      )}

      {children}

      <Filters {...filterProps} />
    </AppColumn>
  );
};

const styles = StyleSheet.create({
  columnStyle: {
    alignItems: 'flex-start',
  },
  absolute: StyleSheet.absoluteFill,
});
