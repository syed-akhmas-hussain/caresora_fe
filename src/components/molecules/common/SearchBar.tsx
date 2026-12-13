import { AppSearchBar, AppSearchBarProps } from '@/components/atoms';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { StyleSheet } from 'react-native';
import { z } from 'zod';

export const SearchBarSchema = z.object({
  search: z.string().optional(),
});

export type SearchText = z.infer<typeof SearchBarSchema>;

export type SearchBarProps = {
  onSearchSubmit: (s: SearchText) => void;
  placeholder?: AppSearchBarProps['placeholder'];
};

export const SearchBar = ({ onSearchSubmit, placeholder }: SearchBarProps) => {
  const defaultSearchText: SearchText = {
    search: '',
  };

  const { control, handleSubmit } = useForm({
    resolver: zodResolver(SearchBarSchema),
    defaultValues: defaultSearchText,
    mode: 'onChange',
  });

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
          onLeftIconPress={handleSubmit(onSearchSubmit)}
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
