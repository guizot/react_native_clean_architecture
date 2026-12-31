import { AxiosInstance, AxiosRequestConfig, create as createAxios } from "axios";
import { Env } from "src/core/domain/entities/Env";
import { IHttpClient } from "src/core/domain/specifications/IHttpClient";

export class HttpClient implements IHttpClient {
  private readonly client: AxiosInstance;

  constructor(private readonly env: Env) {
    this.client = createAxios({
      baseURL: env.apiUrl,
      timeout: 10000,
      headers: {
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json",
      },
    });

    this.client.interceptors.request.use((requestConfig) => {
      if (this.env.githubToken.trim().length > 0) {
        requestConfig.headers.Authorization = `Bearer ${this.env.githubToken.trim()}`;
      }
      return requestConfig;
    });
  }

  public async get<ResponseType = unknown>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<ResponseType> {
    const response = await this.client.get<ResponseType>(url, config);
    return response.data;
  }

  public async post<DataType = unknown, ResponseType = unknown>(
    url: string,
    data?: DataType,
    config?: AxiosRequestConfig
  ): Promise<ResponseType> {
    const response = await this.client.post<ResponseType>(url, data, config);
    return response.data;
  }

  public async patch<DataType = unknown, ResponseType = unknown>(
    url: string,
    data?: DataType,
    config?: AxiosRequestConfig
  ): Promise<ResponseType> {
    const response = await this.client.patch<ResponseType>(url, data, config);
    return response.data;
  }

  public async delete<ResponseType = unknown>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<ResponseType> {
    const response = await this.client.delete<ResponseType>(url, config);
    return response.data;
  }
}

export default HttpClient;
