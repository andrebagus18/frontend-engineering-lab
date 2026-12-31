import { useState } from "react";
import type { ApiResponse, HttpMethodReq } from "../types/api.types";
import { sendApiRequest } from "../services/api.services";
import axios from "axios";

export function useApi() {
  const [method, setMethod] = useState<HttpMethodReq>("GET");
  const [endpoint, setEndpoint] = useState<string>(
    "https://dummyjson.com/products",
  );
  const [response, setResponse] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<string | null>(null);

  const handleSendRequest = async () => {
    if (!endpoint.trim()) return;
    setLoading(true);
    setErrors(null);
    setResponse(null);
    const startTime = performance.now();

    try {
      const result = await sendApiRequest({
        method,
        url: endpoint,
      });
      const duration = performance.now() - startTime;
      setResponse({
        status: result.status,
        statusText: result.statusText,
        data: result.data,
        headers: result.headers as Record<string, unknown>,
        duration,
      });
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setErrors(err.message);
      } else {
        setErrors("Ann unexpected error occured.");
      }
    } finally {
      setLoading(false);
    }
  };

  return {
    method,
    setMethod,
    endpoint,
    setEndpoint,
    loading,
    setErrors,
    handleSendRequest,
  };
}
