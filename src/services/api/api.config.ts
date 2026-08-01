import { APP_CONFIG } from '@/configs';
import { isIos } from '@/utils';
import { getStorage, StorageKeys } from '../storage';

export type ApiConfig = {
  getAccessToken: () => string | undefined;
  getRefreshToken: () => string | undefined;
  getLanguage: () => string;
  getPlatform: () => 'ios' | 'android';
  getAppVersion: () => string;
};

const defaults: ApiConfig = {
  getAccessToken: () => getStorage.getString(StorageKeys.accessToken),
  getRefreshToken: () => getStorage.getString(StorageKeys.refreshToken),
  getLanguage: () => 'en',
  getPlatform: () => (isIos ? 'ios' : 'android'),
  getAppVersion: () => APP_CONFIG.aapVersion,
};

export const apiConfig: ApiConfig = {
  ...defaults,
};

export const configureApi = (config: Partial<ApiConfig> = {}): void => {
  Object.assign(apiConfig, config);
};
