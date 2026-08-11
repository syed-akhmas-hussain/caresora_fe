import { APP_CONFIG } from '@/configs';
import { isIos } from '@/utils';

export type ApiConfig = {
  getLanguage: () => string;
  getPlatform: () => 'ios' | 'android';
  getAppVersion: () => string;
};

const defaults: ApiConfig = {
  getLanguage: () => 'en',
  getPlatform: () => (isIos ? 'ios' : 'android'),
  getAppVersion: () => APP_CONFIG.appVersion,
};

export const apiConfig: ApiConfig = {
  ...defaults,
};

export const configureApi = (config: Partial<ApiConfig> = {}): void => {
  Object.assign(apiConfig, config);
};
