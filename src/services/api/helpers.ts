import { InternalAxiosRequestConfig } from 'axios';

const setHeader = (
  config: InternalAxiosRequestConfig,
  key: string,
  value: string | undefined,
) => {
  if (value !== undefined) {
    config.headers.set(key, value);
  }
};
export const setHeaders = (
  config: InternalAxiosRequestConfig,
  headerObj: Record<string, string | undefined>,
) => {
  for (const [key, value] of Object.entries(headerObj))
    setHeader(config, key, value);
};
