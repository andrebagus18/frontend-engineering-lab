import {
  Send,
  Clock3,
  CheckCircle2,
  Code2,
  Terminal,
  Globe,
  ChevronDown,
  Copy,
  RefreshCw,
  Braces,
  Database,
  CircleAlert,
} from "lucide-react";
import NavHeader from "../molecules/NavHeader";

const sampleResponse = {
  products: [
    {
      id: 1,
      title: "Essence Mascara Lash Princess",
      price: 9.99,
      category: "beauty",
    },
    {
      id: 2,
      title: "Eyeshadow Palette with Mirror",
      price: 19.99,
      category: "beauty",
    },
  ],
  total: 194,
  skip: 0,
  limit: 2,
};

function ApiIntegrationPage() {
  return (
    <div className="space-y-4 p-5 md:p-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <NavHeader />
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-green-500/20 bg-green-500/10 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-green-500" />
          <span className="text-xs font-medium text-green-500">
            API Playground
          </span>
        </div>
      </div>

      {/* Concept Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            title: "HTTP Methods",
            desc: "GET, POST, PUT, PATCH, DELETE",
            icon: Globe,
          },
          {
            title: "Axios",
            desc: "Make HTTP requests",
            icon: Send,
          },
          {
            title: "Async Operations",
            desc: "Handle asynchronous data",
            icon: Clock3,
          },
          {
            title: "JSON Response",
            desc: "Process API response data",
            icon: Braces,
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border p-4 border-blue-900 bg-gray-900"
            >
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/10 text-blue-500">
                <Icon size={19} />
              </div>
              <h3 className="text-sm font-semibold text-white">{item.title}</h3>
              <p className="mt-1 text-xs text-slate-300">{item.desc}</p>
            </div>
          );
        })}
      </div>

      {/* API Playground */}
      <div className="overflow-hidden rounded-xl border border-blue-900 bg-gray-900">
        {/* Playground Header */}
        <div className="flex items-center justify-between border-b px-4 py-4 border-gray-800">
          <div className="flex items-center gap-2">
            <Terminal size={19} className="text-blue-500" />
            <div>
              <h2 className="text-sm font-semibold text-white">
                API Playground
              </h2>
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
                defaultValue="https://dummyjson.com/products"
                placeholder="Enter API endpoint..."
                className="min-w-0 flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
              />

              <button
                type="button"
                disabled
                className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white opacity-60"
              >
                <Send size={15} />
                Send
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
                <button className="text-xs text-blue-500">
                  + Add Parameter
                </button>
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

      {/* Response Viewer */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-blue-900 dark:bg-gray-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 px-4 py-4 dark:border-gray-800">
          <div className="flex items-center gap-2">
            <Code2 size={19} className="text-blue-500" />
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white">
              Response Viewer
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="flex items-center gap-1.5 text-green-500">
              <CheckCircle2 size={14} />
              200 OK
            </span>
            <span className="text-slate-300">145 ms</span>
            <span className="text-slate-300">1.2 KB</span>
          </div>
        </div>

        {/* Response Tabs */}
        <div className="flex items-center justify-between border-b border-gray-200 px-4 dark:border-gray-800">
          <div className="flex gap-5 text-xs">
            <button className="border-b-2 border-blue-500 py-3 font-medium text-blue-500">
              Body
            </button>
            <button className="py-3 text-slate-300">Headers</button>
          </div>
          <button className="flex items-center gap-1.5 py-2 text-xs text-gray-500">
            <Copy size={13} />
            Copy
          </button>
        </div>

        {/* JSON Content */}
        <div className="overflow-x-auto bg-gray-50 p-4 dark:bg-[#111827]">
          <div className="mb-3 flex items-center gap-2 text-sm text-gray-500">
            <Braces size={14} />
            JSON Response
          </div>
          <pre className="min-w-max text-sm leading-6 text-gray-700 dark:text-gray-300">
            {JSON.stringify(sampleResponse, null, 2)}
          </pre>
        </div>
      </div>

      {/* API Integration Demo */}
      <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
        <div className="mb-4 flex items-center gap-2">
          <Database size={19} className="text-blue-500" />

          <div>
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white">
              API Integration Demo
            </h2>

            <p className="text-xs text-gray-500">
              Visualize how API data appears in a React interface.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {sampleResponse.products.map((product) => (
            <div
              key={product.id}
              className="flex items-center justify-between rounded-lg border border-gray-200 p-3 dark:border-gray-700"
            >
              <div>
                <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                  {product.title}
                </h3>

                <p className="mt-1 text-xs text-gray-500">{product.category}</p>
              </div>

              <span className="text-sm font-semibold text-blue-500">
                ${product.price}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Learning Note */}
      <div className="flex gap-3 rounded-xl border border-blue-500/20 bg-blue-500/5 p-4">
        <CircleAlert size={19} className="shrink-0 text-blue-500" />

        <div>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
            Learning Note
          </h3>

          <p className="mt-1 text-xs leading-5 text-gray-500 dark:text-gray-400">
            An API request sends data from the frontend to a server. The server
            processes the request and returns a response that can be used to
            update the React interface.
          </p>
        </div>
      </div>
    </div>
  );
}

export default ApiIntegrationPage;
