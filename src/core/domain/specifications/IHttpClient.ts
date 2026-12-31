import { AxiosRequestConfig } from "axios";

export interface IHttpClient {
  get<ResponseType = unknown>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<ResponseType>;
  post<DataType = unknown, ResponseType = unknown>(
    url: string,
    data?: DataType,
    config?: AxiosRequestConfig
  ): Promise<ResponseType>;
  patch<DataType = unknown, ResponseType = unknown>(
    url: string,
    data?: DataType,
    config?: AxiosRequestConfig
  ): Promise<ResponseType>;
  delete<ResponseType = unknown>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<ResponseType>;
}

export default IHttpClient;
