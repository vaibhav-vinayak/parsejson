import { useState, useEffect } from "react";

// --- Sub-Component: Recursive Tree Node ---
const TreeNode = ({
  label,
  value,
  isLast = true,
}: {
  label?: string;
  value: any;
  isLast?: boolean;
}) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const isObject = value !== null && typeof value === "object";
  const isArray = Array.isArray(value);

  // Helper to render primitive values with syntax highlighting
  const renderValue = (val: any) => {
    if (typeof val === "string")
      return <span className="text-green-400">"{val}"</span>;
    if (typeof val === "number")
      return <span className="text-blue-400">{val}</span>;
    if (typeof val === "boolean")
      return <span className="text-purple-400">{String(val)}</span>;
    if (val === null) return <span className="text-gray-500">null</span>;
    return String(val);
  };

  if (!isObject) {
    return (
      <div className="ml-6 py-0.5 font-monospace text-sm">
        {label && <span className="text-gray-300">"{label}": </span>}
        {renderValue(value)}
        {!isLast && <span className="text-gray-400">,</span>}
      </div>
    );
  }

  const entries = Object.entries(value);
  const opener = isArray ? "[" : "{";
  const closer = isArray ? "]" : "}";

  return (
    <div className="ml-4 font-monospace text-sm">
      <div
        className="cursor-pointer hover:bg-white/5 flex items-center gap-1 group"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <span
          className={`text-[10px] transition-transform ${
            isExpanded ? "rotate-90" : ""
          }`}
        >
          ▶
        </span>
        {label && <span className="text-gray-300">"{label}": </span>}
        <span className="text-gray-400">{opener}</span>
        {!isExpanded && (
          <span className="text-gray-500 px-1 bg-gray-800 rounded text-xs">
            {" "}
            {entries.length} items{" "}
          </span>
        )}
        {!isExpanded && (
          <span className="text-gray-400">
            {closer}
            {!isLast && ","}
          </span>
        )}
      </div>

      {isExpanded && (
        <>
          <div className="border-l border-gray-700 ml-1">
            {entries.map(([k, v], i) => (
              <TreeNode
                key={`${k}-${i}`}
                label={isArray ? undefined : k}
                value={v}
                isLast={i === entries.length - 1}
              />
            ))}
          </div>
          <div className="text-gray-400">
            {closer}
            {!isLast && ","}
          </div>
        </>
      )}
    </div>
  );
};

// --- Main App Component ---
export default function App() {
  const [input, setInput] = useState(
    '{\n  "status": "success",\n  "data": {\n    "id": 101,\n    "tags": ["react", "vite", "json"],\n    "active": true\n  }\n}'
  );
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      if (input.trim() === "") {
        setData(null);
        setError(null);
        return;
      }
      const parsed = JSON.parse(input);
      setData(parsed);
      setError(null);
    } catch (e: any) {
      setError(e.message);
    }
  }, [input]);

  const beautify = () => {
    try {
      const parsed = JSON.parse(input);
      setInput(JSON.stringify(parsed, null, 2));
    } catch (e) {}
  };

  return (
    <div className="h-screen w-screen bg-[#0d1117] text-gray-200 flex flex-col overflow-hidden">
      {/* Header */}
      <header className="h-14 border-b border-gray-800 flex items-center justify-between px-6 bg-[#161b22]">
        <h1 className="text-lg font-bold tracking-tight text-blue-400">
          JSON <span className="text-white">Viewer</span>
        </h1>
        <div className="flex gap-3">
          <button
            onClick={beautify}
            className="px-3 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded text-sm transition-colors"
          >
            Beautify
          </button>
          <button
            onClick={() => {
              setInput("");
              setData(null);
            }}
            className="px-3 py-1 bg-gray-700 hover:bg-gray-600 text-white rounded text-sm transition-colors"
          >
            Clear
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex overflow-hidden">
        {/* Editor Side */}
        <div className="flex-1 border-r border-gray-800 relative">
          <textarea
            className="w-full h-full p-4 bg-transparent outline-none resize-none font-monospace text-sm leading-relaxed"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste your JSON here..."
            spellCheck={false}
          />
          {error && (
            <div className="absolute bottom-4 left-4 right-4 bg-red-900/80 border border-red-500 p-2 rounded text-xs text-red-100 backdrop-blur-sm">
              ⚠️ Invalid JSON: {error}
            </div>
          )}
        </div>

        {/* Tree Side */}
        <div className="flex-1 overflow-auto p-4 bg-[#0d1117] custom-scrollbar">
          {data ? (
            <TreeNode value={data} />
          ) : (
            <div className="h-full flex items-center justify-center text-gray-600 italic">
              Ready to parse...
            </div>
          )}
        </div>
      </main>

      {/* Footer / Status Bar */}
      <footer className="h-8 border-t border-gray-800 bg-[#161b22] px-4 flex items-center justify-between text-[10px] uppercase tracking-widest text-gray-500">
        <div className="flex items-center gap-4">
          <span>Status | {error ? "Syntax Error" : "JSON Valid"}</span>
          <span className="hidden md:inline text-gray-700">|</span>
          {/* Hidden visually but present for screen readers/bots */}
          <span className="sr-only">
            Secure Offline JSON Formatter and Tree Explorer
          </span>
        </div>

        <div className="flex gap-4 items-center">
          <a
            href="/privacy.html"
            className="hover:text-blue-400 transition-colors"
          >
            Privacy Policy
          </a>
          <a
            href="/terms.html"
            className="hover:text-blue-400 transition-colors"
          >
            Terms of Service
          </a>
        </div>
      </footer>
    </div>
  );
}
