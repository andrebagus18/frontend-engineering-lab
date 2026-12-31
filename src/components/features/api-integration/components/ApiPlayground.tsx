import { Send, Terminal } from "lucide-react";
import type { HttpMethodReq } from "../types/api.types";
import type { Dispatch, SetStateAction } from "react";

type ApiProps = {
  method: HttpMethodReq;
  setMethod: Dispatch<SetStateAction<HttpMethodReq>>;
  endpoint: string;
  setEndpoint: Dispatch<SetStateAction<string>>;
  loading: boolean;
  handleSendRequest: () => Promise<void>;
};

function ApiIntegration({
  method,
  setMethod,
  endpoint,
  setEndpoint,
  loading,
  handleSendRequest,
}: ApiProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-blue-900 bg-gray-900">
      {/* Playground Header */}
      <div className="flex items-center justify-between border-b px-4 py-4 border-gray-800">
        <div className="flex items-center gap-2">
          <Terminal size={19} className="text-blue-500" />
          <div>
            <h2 className="text-sm font-semibold text-white">API Playground</h2>
            <p className="text-xs text-slate-300">
              Build and test your HTTP requests
            </p>
          </div>
        </div>
        <span className="rounded-md bg-gray-100 px-2 py-1 text-xs text-slate-300 dark:bg-gray-800">
          REST API
        </span>
      </div>

      <div className="space-y-5 p-4">
        {/* Request Builder */}
        <div>
          <label className="mb-2 block text-xs font-medium text-slate-300">
            REQUEST URL
          </label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <select
              defaultValue="GET"
              value={method}
              onChange={(e) => setMethod(e.target.value as HttpMethodReq)}
              className="rounded-lg border px-2 text-md font-semibold text-green-600 outline-none dark:border-gray-800 dark:bg-gray-800"
            >
              <option value="GET">GET</option>
              <option value="POST">POST</option>
              <option value="PUT">PUT</option>
              <option value="PATCH">PATCH</option>
              <option value="DELETE">DELETE</option>
            </select>
            <input
              type="text"
              value={endpoint}
              onChange={(e) => setEndpoint(e.target.value)}
              defaultValue="https://dummyjson.com/products"
              placeholder="Enter API endpoint..."
              className="min-w-0 flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
            />

            <button
              type="button"
              onClick={handleSendRequest}
              disabled={!endpoint.trim()}
              className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 px-5 py-2.5 text-sm font-medium text-white opacity-60 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send size={15} />
              {loading ? "Loading..." : "Send"}
            </button>
          </div>
        </div>

        {/* Request Configuration */}
        <div>
          <div className="flex gap-5 border-b border-gray-200 text-sm dark:border-gray-800">
            <button className="border-b-2 border-blue-500 pb-2 font-medium text-blue-500">
              Params
            </button>
            <button className="pb-2 text-slate-300">Headers</button>
            <button className="pb-2 text-slate-300">Body</button>
          </div>
          <div className="py-4">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-xs font-semibold text-gray-700 dark:text-slate-300">
                Query Parameters
              </h3>
              <button className="text-xs text-blue-500">+ Add Parameter</button>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <input
                defaultValue="limit"
                placeholder="Key"
                className="rounded-lg border border-gray-300 bg-transparent px-3 py-2 text-slate-300 text-sm outline-none dark:border-gray-700"
              />
              <input
                defaultValue="10"
                placeholder="Value"
                className="rounded-lg border border-gray-300 bg-transparent px-3 py-2 text-slate-300 text-sm outline-none dark:border-gray-700"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ApiIntegration;
