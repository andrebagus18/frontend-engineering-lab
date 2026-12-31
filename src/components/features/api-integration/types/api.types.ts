export type HttpMethodReq = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type ApiResponse = {
  status: number;
  statusText: string;
  data: unknown;
  headers: Record<string, unknown>;
  duration: number;
};
