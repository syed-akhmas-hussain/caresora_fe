import { Platform } from 'react-native';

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
