import { useState } from "react";
import { Check, Copy } from "lucide-react";

type CodeBlockProps = {
  code: string;
  language?: string;
};

function CodeBlock({ code, language = "tsx" }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);

    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="overflow-hidden rounded-xl border border-gray-800 bg-[#171923]">
      <div className="flex items-center justify-between border-b border-gray-700 px-4 py-3">
        <span className="text-xs font-medium uppercase text-gray-400">
          {language}
        </span>

        <button
          onClick={handleCopy}
          className="flex items-center gap-2 text-xs text-gray-400 hover:text-white"
        >
          {copied ? (
            <>
              <Check size={14} />
              Copied
            </>
          ) : (
            <>
              <Copy size={14} />
              Copy
            </>
          )}
        </button>
      </div>

      <pre className="overflow-x-auto p-4 text-sm leading-6 text-gray-200">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export default CodeBlock;
