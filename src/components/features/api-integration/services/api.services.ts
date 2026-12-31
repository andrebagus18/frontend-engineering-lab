import type { HttpMethodReq } from "../types/api.types";
import api from "./api";

type ApiRequestConfig = {
  method: HttpMethodReq;
  url: string;
  timeout?: number;
  headers?: Record<string, string>;
  params?: Record<string, string>;
  data?: unknown;
};

export async function sendApiRequest({
  method,
  url,
  timeout,
  headers,
  params,
  data,
}: ApiRequestConfig) {
  const response = api.request({ method, url, timeout, headers, params, data });
  return response;
}
