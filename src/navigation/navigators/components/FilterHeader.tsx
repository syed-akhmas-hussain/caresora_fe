import { AppColumn } from '@/components/atoms';
import { FiltersProps, Filters } from '@/components/molecules/common';
import { BlurView } from '@react-native-community/blur';
import { ReactNode } from 'react';
import { StyleSheet } from 'react-native';

export type FilterHeaderProps = FiltersProps & {
  children?: ReactNode;
};

export const FilterHeader = ({
  children,
  ...filterProps
}: FilterHeaderProps) => {
  return (
    <AppColumn columnStyle={styles.columnStyle}>
      <BlurView
        style={styles.absolute}
        blurType="light"
        blurAmount={2}
        reducedTransparencyFallbackColor="white"
      />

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
