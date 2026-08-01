import { AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import { apiClient } from './axios';
import { apiConfig } from './api.config';
import { HEADER_KEYS } from '@/constants/headers';
import { setHeaders } from './helpers';

type OnRequest = (
  config: InternalAxiosRequestConfig,
) => InternalAxiosRequestConfig;
type OnResponse = (res: AxiosResponse) => AxiosResponse;
type OnError = (error: unknown) => unknown;
type InterceptorOptions = {
  onRequest?: OnRequest;
  onRequestError?: OnError;
  onResponse?: OnResponse;
  onResponseError?: OnError;
};
type RequestInterceptor = Pick<
  InterceptorOptions,
  'onRequest' | 'onRequestError'
>;
type ResponseInterceptor = Pick<
  InterceptorOptions,
  'onResponse' | 'onResponseError'
>;

const registerRequestInterceptor = ({
  onRequest,
  onRequestError,
}: RequestInterceptor) => {
  return apiClient.interceptors.request.use(
    config => {
      const { getAccessToken, getAppVersion, getLanguage, getPlatform } =
        apiConfig;
      const accessToken = getAccessToken();
      setHeaders(config, {
        [HEADER_KEYS.AUTHORIZATION]: accessToken
          ? `Bearer ${accessToken}`
          : undefined,
        [HEADER_KEYS.ACCEPT_LANGUAGE]: getLanguage(),
        [HEADER_KEYS.APP_VERSION]: getAppVersion(),
        [HEADER_KEYS.PLATFORM]: getPlatform(),
      });
      return onRequest?.(config) ?? config;
    },
    error => {
      return onRequestError?.(error) ?? Promise.reject(error);
    },
  );
};
const registerResponseInterceptor = ({
  onResponse,
  onResponseError,
}: ResponseInterceptor) => {
  return apiClient.interceptors.response.use(
    resp => {
      /*
      const { getRefreshToken } = apiConfig;
      const refreshToken = getRefreshToken();
      //request new access token by making a post call and sending refreshToken
      //make this function reusabele when needed and remove it from here, shift it to helper/utils
      const requestAccessToken = (refreshToken: string | undefined) => {
        //make post call
        //set access token in mmkv storage
      };
      if (resp.status === 401) {
        requestAccessToken(refreshToken);
      }
        */
      return onResponse?.(resp) ?? resp;
    },
    error => {
      return onResponseError?.(error) ?? Promise.reject(error);
    },
  );
};
export const configureInterceptors = ({
  onRequest,
  onRequestError,
  onResponse,
  onResponseError,
}: InterceptorOptions) => {
  registerRequestInterceptor({ onRequest, onRequestError });
  registerResponseInterceptor({ onResponse, onResponseError });
};
