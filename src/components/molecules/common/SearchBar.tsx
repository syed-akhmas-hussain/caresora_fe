import { AppSearchBar } from '@/components/atoms';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { StyleSheet } from 'react-native';
import { z } from 'zod';
import { SearchBarProps, SearchText } from './types';

export const SearchBarSchema = z.object({
  search: z.string().optional(),
});

export const SearchBar = ({ onSearchSubmit, placeholder }: SearchBarProps) => {
  const defaultSearchText: SearchText = {
    search: '',
  };

  const { control, handleSubmit } = useForm({
    resolver: zodResolver(SearchBarSchema),
    defaultValues: defaultSearchText,
    mode: 'onChange',
  });

  const onLeftIconPress = () => handleSubmit(onSearchSubmit);
  return (
    <Controller
      control={control}
      name="search"
      render={({ field: { onBlur, onChange, value } }) => (
        <AppSearchBar
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          onSubmitEditing={handleSubmit(onSearchSubmit)}
          onLeftIconPress={onLeftIconPress}
          containerStyle={styles.searchBar}
          fullWidth={false}
        />
      )}
    />
  );
};

const styles = StyleSheet.create({
  searchRow: {
    width: '100%',
    alignItems: 'center',
  },
  searchBar: {
    flex: 1,
  },
});
