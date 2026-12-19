import axios, { type AxiosInstance, type AxiosRequestConfig } from "axios";

import { toast } from "@/components/ui/toast";

const NPS_PROXY_BASE_URL = "/api/nps";

export class HttpService {
  private readonly client: AxiosInstance;

  constructor(config?: AxiosRequestConfig) {
    this.client = axios.create({
      timeout: 10_000,
      ...config,
    });

    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        const errorMessage = error?.response?.data?.error?.message
          ? error.response.data.error.message
          : "An unexpected error occurred.";

        const errorCode = error?.response?.data?.error?.code
          ? error.response.data.error.code
          : "Request failed!";

        toast.add({
          title: errorCode,
          description: errorMessage,
          type: "error",
        });

        throw error;
      },
    );
  }

  /**
   * Sends an HTTP GET request.
   *
   * By default, the request is sent through the NPS Vercel proxy.
   *
   * Set `skipNps` to `true` for requests to another API. In that case, no NPS
   * proxy base URL is added; caller-provided URL and configuration are used.
   */
  get<T>(url: string, config?: AxiosRequestConfig, skipNps = false) {
    if (skipNps) {
      return this.client.get<T>(url, config);
    }

    return this.client.get<T>(url, {
      baseURL: NPS_PROXY_BASE_URL,
      ...config,
    });
  }
}

export default new HttpService();
