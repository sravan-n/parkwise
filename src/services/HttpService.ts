import axios, { type AxiosInstance, type AxiosRequestConfig } from "axios";

import { toast } from "@/components/ui/toast";

const PROXY_BASE_URL = "/api/nps";

// Local development: set useLocalProxy to true and add the NPS API base URL
// and key below. When useLocalProxy is false, requests use the Vercel proxy.
const LOCAL_BASE_URL = "<<LOCAL_BASE_URL>>";
const LOCAL_API_KEY = "<<LOCAL_API_KEY>>";

export class HttpService {
  private readonly client: AxiosInstance;
  private readonly useLocalProxy: boolean = false;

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

    if (this.useLocalProxy) {
      return this.client.get<T>(url, {
        baseURL: LOCAL_BASE_URL,
        ...config,
        headers: {
          accept: "application/json",
          "X-Api-Key": LOCAL_API_KEY,
          ...config?.headers,
        },
      });
    }

    return this.client.get<T>(url, {
      baseURL: PROXY_BASE_URL,
      ...config,
    });
  }
}

export default new HttpService();
