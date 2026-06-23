import React from 'react';

export default function ResponseDisplay({ response, loading }) {
  return (
    <div className="flex-1 min-h-0 bg-zinc-950 border border-zinc-800 rounded-2xl flex flex-col shadow-2xl overflow-hidden">
      <div className="border-b border-zinc-800 bg-zinc-900/40 px-4 py-3 flex items-center justify-between">
        <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Response Terminal</span>
      </div>

      <div className="flex-1 p-4 font-mono text-sm overflow-auto text-zinc-300">
        {loading ? (
          <div className="h-full flex items-center justify-center text-zinc-500 gap-2">
            <svg className="animate-spin h-5 w-5 text-emerald-500" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            <span>Forging request payload...</span>
          </div>
        ) : response ? (
          <pre className="whitespace-pre-wrap selection:bg-emerald-500/20">{response}</pre>
        ) : (
          <div className="h-full flex items-center justify-center text-zinc-600 text-center">
            <p>Ready. Configure your request layers above and strike Send.</p>
          </div>
        )}
      </div>
    </div>
  );
}