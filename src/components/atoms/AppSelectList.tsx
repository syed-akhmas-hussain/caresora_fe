import { Colors, Radius, Sizes, verticalScale } from '@/theme';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import {
  MultipleSelectList,
  SelectList,
  SelectListProps,
} from 'react-native-dropdown-select-list';
import { AppIconButton } from './AppIconButton';
import { AppRow } from './AppRow';
import { AppIcon } from './AppIcon';

export type SelectListData = {
  key: string | number;
  value: string;
  disabled?: boolean;
};

export type AppSelectListProps = {
  data: SelectListData[];
  multiSelect?: boolean;
} & Omit<SelectListProps, 'data'>;

export const AppSelectList = ({
  multiSelect = false,
  ...rest
}: AppSelectListProps) => {
  const [dropDown, setDropDown] = useState(false);
  const Wrapper = multiSelect ? MultipleSelectList : SelectList;
  const arrowIcon = <AppIcon size={Sizes.xl} name="ChevronDown" />;
  const closeicon = <AppIcon size={Sizes.xl} name="ChevronUp" />;
  return (
    <AppRow rowStyle={styles.selectContainer}>
      <View style={styles.dropdownContainer}>
        <Wrapper
          {...rest}
          boxStyles={styles.box}
          dropdownStyles={styles.dropdown}
          inputStyles={styles.input}
          arrowicon={arrowIcon}
          closeicon={closeicon}
        />
      </View>
      <AppIconButton
        iconName="X"
        iconSize={Sizes.xl}
        style={styles.resetIcon}
      />
    </AppRow>
  );
};

const styles = StyleSheet.create({
  dropdownContainer: {
    flex: 1,
  },
  box: {
    backgroundColor: Colors.surface,
    borderColor: Colors.border.default,
    borderWidth: 1,
    borderTopLeftRadius: Radius.md,
    borderBottomLeftRadius: Radius.md,
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
    borderRightWidth: 0,
    minHeight: verticalScale(Sizes._6xl),
  },
  dropdown: {
    backgroundColor: Colors.surface,
  },
  input: {
    color: Colors.text.primary,
  },
  badgeStyle: { backgroundColor: Colors.badge.primary.background },
  selectContainer: {
    width: '100%',
    gap: 0,
  },
  resetIcon: {
    alignSelf: 'flex-start',
    height: verticalScale(Sizes._6xl),
    backgroundColor: Colors.surface,
    borderTopRightRadius: Radius.md,
    borderBottomRightRadius: Radius.md,
    borderLeftWidth: 0,
    borderBottomWidth: 1,
  },
});
