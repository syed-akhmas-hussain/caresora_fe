import { RefObject } from 'react';
import { FieldErrors, FieldValues } from 'react-hook-form';
import { Linking, Platform } from 'react-native';
import { KeyboardAwareScrollViewRef } from 'react-native-keyboard-controller';

export const isIos = Platform.OS === 'ios';
export const isAndroid = Platform.OS === 'android';
export const currentDateAndTime = (): string => new Date().toLocaleString();
export const currentTimeInUtc = (): string => new Date().toISOString();
export const formatDateTime = (
  mode: 'date' | 'time' | 'datetime',
  date: Date,
) => {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    return '';
  }
  return mode === 'date'
    ? date.toLocaleDateString()
    : mode === 'time'
    ? date.toLocaleTimeString([], {
        hour: 'numeric',
        minute: '2-digit',
      })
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
  const firstError = Object.keys(errors)
    .filter(name => fieldPositions.current[name] !== undefined)
    .sort((a, b) => fieldPositions.current[a] - fieldPositions.current[b])[0];
  if (!firstError) return;
  const y = fieldPositions.current[firstError];

  if (y !== undefined) {
    scrollRef.current?.scrollTo({
      y,
      animated: true,
    });
  }
};

export const appendOpacity = (color: string, opacity: number): string => {
  const alpha = Math.round(Math.max(0, Math.min(1, opacity)) * 255)
    .toString(16)
    .padStart(2, '0');

  return `${color}${alpha}`;
};
export const getFirstLetter = (name: string) => {
  const abriviated = name
    .split(' ')
    .map(word => word[0])
    .join('');
  return `${abriviated[0]}${abriviated[1]}`;
};

export const rangeChecker = (
  val: number | undefined,
  min: number,
  max: number,
) => {
  if (!val) return;
  return val >= min && val <= max;
};

export const generateRangeErrorMsg = (
  field: string,
  min: number,
  max: number,
) => `Enter a valid ${field} number from ${min} to ${max}`;

export const getCapitalLetter = (word: string) =>
  word.replace(word[0], word[0].toUpperCase());

export const openDialer = async (phoneNumber: string | number) => {
  const url = `tel:${String(phoneNumber)}`;

  try {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    } else {
      console.log('Error', 'Phone dialer is not supported on this device');
    }
  } catch (error) {
    console.log('Error', 'Failed to open phone dialer', error);
  }
};
