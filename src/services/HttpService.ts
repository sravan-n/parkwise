import axios, { type AxiosInstance, type AxiosRequestConfig } from "axios";

import { toast } from "@/components/ui/toast";

export class HttpService {
  private readonly client: AxiosInstance;

  constructor(config?: AxiosRequestConfig) {
    this.client = axios.create({
      timeout: 10_000,
      headers: {
        accept: "application/json",
      },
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

  get<T>(url: string, config?: AxiosRequestConfig) {
    return this.client.get<T>(url, config);
  }
}

export default new HttpService();
