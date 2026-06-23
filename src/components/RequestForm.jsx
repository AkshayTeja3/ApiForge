import React from 'react';

export default function RequestForm({
  url,
  setUrl,
  method,
  setMethod,
  headers,
  setHeaders,
  body,
  setBody,
  curlInput,
  setCurlInput,
  onImportCurl,
  onSend,
  loading
}) {

  const handleHeaderChange = (index, field, value) => {
    setHeaders(prevHeaders =>
      prevHeaders.map((h, i) => i === index ? { ...h, [field]: value } : h)
    );
  };

  const addHeaderField = () => {
    setHeaders(prev => [...prev, { key: "", value: "" }]);
  };

  const removeHeaderField = (index) => {
    setHeaders(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-6 bg-zinc-900/20 p-6 rounded-2xl border border-zinc-800/80">

      {/* 🚀 URL Construction Input Bar */}
      <div className="flex gap-3">
        <select
          value={method}
          onChange={(e) => setMethod(e.target.value)}
          className="bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm font-bold text-zinc-300 focus:outline-none focus:border-emerald-500 uppercase tracking-wide cursor-pointer min-w-[110px]"
        >
          {['GET', 'POST', 'PUT', 'DELETE', 'PATCH'].map(m => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Enter destination URL layer (e.g., https://api.github.com/users)"
          className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm font-mono text-zinc-300 focus:outline-none focus:border-emerald-500"
        />
        <button
          onClick={onSend}
          disabled={loading || !url}
          className="bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-zinc-950 font-bold px-6 py-3 rounded-xl text-sm transition tracking-wider uppercase shadow-lg shadow-emerald-900/10"
        >
          Send
        </button>
      </div>

      {/* 🛠️ Dynamic Headers Panel */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Headers Configuration</label>
          <button
            onClick={addHeaderField}
            className="text-xs text-emerald-400 hover:text-emerald-300 font-medium transition"
          >
            + Add Header Tuple
          </button>
        </div>
        <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
          {headers.map((header, index) => (
            <div key={index} className="flex gap-2 items-center">
              <input
                type="text"
                placeholder="Key"
                value={header.key}
                onChange={(e) => handleHeaderChange(index, 'key', e.target.value)}
                className="w-1/2 bg-zinc-950 border border-zinc-800/80 rounded-xl px-3 py-2 text-xs font-mono text-zinc-300 focus:outline-none focus:border-emerald-500"
              />
              <input
                type="text"
                placeholder="Value"
                value={header.value}
                onChange={(e) => handleHeaderChange(index, 'value', e.target.value)}
                className="w-1/2 bg-zinc-950 border border-zinc-800/80 rounded-xl px-3 py-2 text-xs font-mono text-zinc-300 focus:outline-none focus:border-emerald-500"
              />
              {headers.length > 1 && (
                <button
                  onClick={() => removeHeaderField(index)}
                  className="text-zinc-500 hover:text-rose-400 p-1 transition"
                  title="Remove header row"
                >
                  ✕
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 📦 JSON Payload Editor Area */}
      {['POST', 'PUT', 'PATCH'].includes(method) && (
        <div className="space-y-2">
          <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Request JSON Payload Body</label>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="{\n  \"key\": \"value\"\n}"
            rows="5"
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-4 text-xs font-mono text-zinc-300 focus:outline-none focus:border-emerald-500 resizable-none"
          />
        </div>
      )}

      {/* 🔮 cURL Conversion Terminal Command Input */}
      <div className="pt-4 border-t border-zinc-800/60 space-y-2">
        <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider block">Import cURL Snippet</label>
        <div className="flex gap-2">
          <input
            type="text"
            value={curlInput}
            onChange={(e) => setCurlInput(e.target.value)}
            placeholder="Paste cURL command here..."
            className="flex-1 bg-zinc-950/60 border border-zinc-800/60 rounded-xl px-3 py-2 text-xs font-mono text-zinc-400 focus:outline-none focus:border-zinc-700"
          />
          <button
            onClick={onImportCurl}
            className="bg-zinc-800 hover:bg-zinc-700 text-zinc-300 px-4 py-2 rounded-xl text-xs font-semibold transition tracking-wide"
          >
            Import
          </button>
        </div>
      </div>

    </div>
  );
}