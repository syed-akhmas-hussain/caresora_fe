export const HTTP_METHODS = {
  GET: 'get',
  POST: 'post',
  PUT: 'put',
  PATCH: 'patch',
  DELETE: 'delete',
} as const;
export const ENDPOINT_NAMES = {
  HOME: 'HOME',
  ABOUT: 'ABOUT',
  REFRESH_TOKEN: 'REFRESH_TOKEN',
} as const;
export const ENDPOINTS = {
  [ENDPOINT_NAMES.HOME]: {
    url: 'api/home',
    method: HTTP_METHODS.GET,
  },
  [ENDPOINT_NAMES.ABOUT]: {
    url: 'api/about',
    method: HTTP_METHODS.GET,
  },
  [ENDPOINT_NAMES.REFRESH_TOKEN]: {
    url: 'auth/refresh-token',
    method: HTTP_METHODS.POST,
  },
} as const;
export interface ApiRequestMap {
  [ENDPOINT_NAMES.HOME]: any; //write type name, which must come from ApiRequest.d.ts(global)
  [ENDPOINT_NAMES.ABOUT]: any;
  [ENDPOINT_NAMES.REFRESH_TOKEN]: any;
}
export interface ApiResponseMap {
  [ENDPOINT_NAMES.HOME]: any; //write type name, which must come from ApiResponse.d.ts(global)
  [ENDPOINT_NAMES.ABOUT]: any;
  [ENDPOINT_NAMES.REFRESH_TOKEN]: any;
}
