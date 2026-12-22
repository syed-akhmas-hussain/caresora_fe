import { AppIconButtonProps, AppSearchBarProps } from '@/components/atoms';
import { ReactNode } from 'react';
import { DefaultValues, FieldValues } from 'react-hook-form';
import { ViewProps } from 'react-native';
import { Fields } from '../form';
import z from 'zod';
import { SearchBarSchema } from './SearchBar';

export type CardProps = {
  children: ReactNode;
  style?: ViewProps['style'];
  btnConfig?: AppIconButtonProps;
};

export type FilterBottomSheetProps<
  TFieldValues extends FieldValues,
  TOutput extends FieldValues = TFieldValues,
> = {
  schema: z.ZodType<TOutput, TFieldValues>;
  defaultValues: DefaultValues<TFieldValues>;
  fields: Fields<TFieldValues>[];
  onSubmit: (data: TOutput) => void;
};

export type FiltersProps = {
  openBottomSheet?: () => void;
  closeBottomSheet?: () => void;
  onSearchSubmit?: (s: SearchText) => void;
  searchbarPlaceholder?: AppSearchBarProps['placeholder'];
  withBlur?: boolean;
};

export type SearchText = z.infer<typeof SearchBarSchema>;

export type SearchBarProps = {
  onSearchSubmit: (s: SearchText) => void;
  placeholder?: AppSearchBarProps['placeholder'];
};
