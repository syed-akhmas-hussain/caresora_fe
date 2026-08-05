import {
  ApiRequestMap,
  ApiResponseMap,
  ENDPOINTS,
  HTTP_METHODS,
} from '@/constants/api';
import { MutationOptions, UseQueryOptions } from '@tanstack/react-query';
import { AxiosRequestConfig } from 'axios';

export type HttpMethod = (typeof HTTP_METHODS)[keyof typeof HTTP_METHODS];

export type EachEndpoint = {
  url: string;
  method: HttpMethod;
};

export type ApiName = keyof typeof ENDPOINTS;

type ApiNamesByMethod<TMethod extends EachEndpoint['method']> = {
  [K in keyof typeof ENDPOINTS]: (typeof ENDPOINTS)[K]['method'] extends TMethod
    ? K
    : never;
}[keyof typeof ENDPOINTS];
export type GetApiName = ApiNamesByMethod<typeof HTTP_METHODS.GET>;

export type PostApiName = ApiNamesByMethod<typeof HTTP_METHODS.POST>;

export type PutApiName = ApiNamesByMethod<typeof HTTP_METHODS.PUT>;

export type PatchApiName = ApiNamesByMethod<typeof HTTP_METHODS.PATCH>;

export type DeleteApiName = ApiNamesByMethod<typeof HTTP_METHODS.DELETE>;
export type MutationApiName =
  | PostApiName
  | PutApiName
  | PatchApiName
  | DeleteApiName;

interface ApiNameProps<T extends ApiName> {
  apiName: T;
}

type ApiRequestConfig = Pick<
  AxiosRequestConfig,
  'params' | 'signal' | 'headers'
>;

export type GetApi<T extends GetApiName> = Omit<
  UseQueryOptions<ApiResponseMap[T]>,
  'queryFn'
> &
  ApiRequestConfig &
  ApiNameProps<T>;

export type MutationApi<T extends MutationApiName> = Omit<
  MutationOptions<ApiResponseMap[T], Error, ApiRequestMap[T]>,
  'mutationFn'
> &
  ApiRequestConfig &
  ApiNameProps<T>;
