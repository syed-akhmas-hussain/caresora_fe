import { AppIconButton, AppRow, AppSearchBarProps } from '@/components/atoms';
import { Colors, moderateScale, Sizes, verticalScale } from '@/theme';
import { StyleSheet, View } from 'react-native';
import { SearchBar, SearchText } from './SearchBar';

export type FilterProps = {
  openBottomSheet?: () => void;
  closeBottomSheet?: () => void;
  onSearchSubmit?: (s: SearchText) => void;
  searchbarPlaceholder?: AppSearchBarProps['placeholder'];
};

export const Filters = ({
  openBottomSheet,
  onSearchSubmit,
  searchbarPlaceholder,
}: FilterProps) => {
  return (
    <AppRow rowStyle={styles.container} justifyContent="flex-end">
      {onSearchSubmit && (
        <SearchBar
          onSearchSubmit={onSearchSubmit}
          placeholder={searchbarPlaceholder}
        />
      )}
      <View style={styles.filterButton}>
        <AppIconButton
          iconName="Funnel"
          iconSize={moderateScale(Sizes.xl)}
          onPress={openBottomSheet}
          borderless
        />
      </View>
    </AppRow>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingBottom: verticalScale(Sizes._2xs),
  },
  filterButton: {
    padding: moderateScale(Sizes.xs),
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: moderateScale(Sizes.xs),
    backgroundColor: Colors.primary,
  },
});
