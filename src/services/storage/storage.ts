import { createMMKV } from 'react-native-mmkv';
export type StorageValue = string | number | boolean | object;
const storage = createMMKV();
export const setStorage = (key: string, value: StorageValue) => {
  if (typeof value === 'object' && value != null)
    storage.set(key, JSON.stringify(value));
  else storage.set(key, value);
};
export const getString = (key: string) => storage.getString(key);
export const getNumber = (key: string) => storage.getNumber(key);
export const getBoolean = (key: string) => storage.getBoolean(key);
export const getObject = <T>(key: string): T | undefined => {
  const value = storage.getString(key);
  if (!value) {
    return undefined;
  }
  try {
    return JSON.parse(value) as T;
  } catch {
    return undefined;
  }
}; //for object and array
export const clearStorage = () => storage.clearAll();
export const hasStorageKey = (key: string) => storage.contains(key);
export const removeFromStorage = (key: string) => storage.remove(key);
