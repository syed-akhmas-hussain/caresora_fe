import { Dispatch, RefObject, SetStateAction } from 'react';
import { FieldErrors, FieldPath, FieldValues } from 'react-hook-form';
import { Platform } from 'react-native';
import { Asset, launchImageLibrary } from 'react-native-image-picker';
import { Media } from './types/types';
import { KeyboardAwareScrollViewRef } from 'react-native-keyboard-controller';

export const isIos = Platform.OS === 'ios';
export const isAndroid = Platform.OS === 'android';
export const currentDateAndTime = (): string => new Date().toLocaleString();
export const currentTimeInUtc = (): string => new Date().toISOString();
export const formatDateTime = (
  mode: 'date' | 'time' | 'datetime',
  date: Date,
) => {
  return mode === 'date'
    ? date.toLocaleDateString()
    : mode === 'time'
    ? date.toLocaleTimeString()
    : date.toLocaleString();
};
export const formatFieldLabel = (name: string): string => {
  return name
    .replace(/([a-z])([A-Z])/g, '$1 $2') // camelCase
    .replace(/[_-]+/g, ' ') // snake_case / kebab-case
    .replace(/\s+/g, ' ') // multiple spaces
    .trim()
    .replace(/\b\w/g, char => char.toUpperCase());
};
export const onErrorGeneral = <TFieldValues extends FieldValues>(
  errors: FieldErrors<TFieldValues>,
  fieldPositions: RefObject<Record<string, number>>,
  scrollRef: RefObject<KeyboardAwareScrollViewRef | null>,
) => {
  const firstError = Object.keys(errors)[0] as FieldPath<TFieldValues>;
  if (!firstError) return;
  const y = fieldPositions.current[firstError];
  console.log('ERRORS: ', {
    errors: Object.keys(errors),
    fieldPositions: fieldPositions.current,
    name: fieldPositions.current[firstError],
    scrollRef: !!scrollRef.current,
  });
  if (!y) return;
  scrollRef.current?.scrollTo({
    y,
    animated: true,
  });
};
export const normalizeMedia = (asset: Asset) => {
  const {
    uri,
    type: mimeType,
    fileName: name,
    fileSize: size,
    width,
    height,
  } = asset;
  if (!uri) return null;
  return {
    uri,
    mimeType,
    name,
    size,
    width,
    height,
  };
};

export const onUploadPress = async (
  onChange?: Dispatch<SetStateAction<Media | undefined>>,
) => {
  const result = await launchImageLibrary({
    mediaType: 'photo',
  });
  const { didCancel, assets } = result;
  if (didCancel) return;
  const asset = assets?.[0];
  if (!asset) return;
  const media = normalizeMedia(asset);
  media && onChange?.(media);
};
