export const HTTP_METHODS = {
  GET: 'get',
  POST: 'post',
  PUT: 'put',
  PATCH: 'patch',
  DELETE: 'delete',
} as const;
export const ENDPOINTS = {
  HOME: {
    url: 'api/home',
    method: HTTP_METHODS.GET,
  },
  ABOUT: {
    url: 'api/about',
    method: HTTP_METHODS.GET,
  },
} as const;
export interface ApiRequestMap {
  HOME: any; //write type name, which must come from ApiRequest.d.ts(global)
  ABOUT: any;
}
export interface ApiResponseMap {
  HOME: any; //write type name, which must come from ApiResponse.d.ts(global)
  ABOUT: any;
}
