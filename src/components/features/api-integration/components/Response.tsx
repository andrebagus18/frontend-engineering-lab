import { Braces, Code2, CheckCircle2, Copy } from "lucide-react";

function Response() {
  return (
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
          {/* {JSON.stringify(, null, 2)} */}
        </pre>
      </div>
    </div>
  );
}

export default Response;
