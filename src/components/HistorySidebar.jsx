import React from 'react';

export default function HistorySidebar({ history, onSelectHistory }) {
  return (
    <div className="w-80 border-r border-zinc-800 bg-zinc-900/50 p-4 flex flex-col h-full">
      <div className="flex items-center gap-2 mb-6">
        <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
        <h2 className="font-semibold text-zinc-200">Request History</h2>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2 pr-1">
        {history.length === 0 ? (
          <p className="text-sm text-zinc-500 text-center py-8">No requests yet</p>
        ) : (
          history.map((item) => (
            <button
              key={item.id}
              onClick={() => onSelectHistory(item)}
              className="w-full text-left p-3 rounded-xl bg-zinc-950 border border-zinc-800/60 hover:border-zinc-700 hover:bg-zinc-900 transition flex flex-col gap-1.5 group"
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                  item.method === 'GET' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                  item.method === 'POST' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                  'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                }`}>
                  {item.method}
                </span>
                <span className={`text-xs font-mono font-medium ${
                  item.statusCode >= 200 && item.statusCode < 300 ? 'text-emerald-400' : 'text-rose-400'
                }`}>
                  {item.statusCode}
                </span>
              </div>
              <span className="text-sm text-zinc-400 truncate font-mono tracking-tight group-hover:text-zinc-200 transition">
                {item.url}
              </span>
            </button>
          ))
        )}
      </div>
    </div>
  );
}