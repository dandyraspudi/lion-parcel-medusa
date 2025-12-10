/* eslint-disable no-unused-vars */
export interface ApiServiceInterface {
  invoke(
    method: any,
    url: string,
    params: Record<string, any>,
    payload: any,
    headers?: Map<string, string>
  ): Promise<any>;
}

export enum RequestType {
  get,
  post,
  put,
  patch,
  delete
}
