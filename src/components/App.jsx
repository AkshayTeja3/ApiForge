import React, { useState, useEffect } from 'react';
import axios from 'axios';
import HistorySidebar from './components/HistorySidebar';
import RequestForm from './components/RequestForm';
import ResponseDisplay from './components/ResponseDisplay';

const API_BASE_URL = "http://localhost:8080/api";

export default function App() {
  const [url, setUrl] = useState('');
  const [method, setMethod] = useState('GET');
  const [headers, setHeaders] = useState([{ key: '', value: '' }]);
  const [body, setBody] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [curlInput, setCurlInput] = useState('');

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/history`);
      setHistory(res.data);
    } catch (err) {
      console.error("Failed to sync backend log history matrices:", err);
    }
  };

  const handleImportCurl = () => {
    if (!curlInput) return;

    const urlMatch = curlInput.match(/curl\s+['"]?([^'"]+)['"]?/);
    if (urlMatch) setUrl(urlMatch[1]);

    const methodMatch = curlInput.match(/-X\s+(\w+)/) || curlInput.match(/--request\s+(\w+)/);
    if (methodMatch) setMethod(methodMatch[1].toUpperCase());

    const headerMatches = [...curlInput.matchAll(/-H\s+['"]([^'"]+)['"]/g)];
    if (headerMatches.length > 0) {
      const parsedHeaders = headerMatches.map(m => {
        const parts = m[1].split(':');
        return { key: parts[0]?.trim() || '', value: parts[1]?.trim() || '' };
      });
      setHeaders(parsedHeaders);
    }

    const bodyMatch = curlInput.match(/-d\s+['"]([^'"]+)['"]/);
    if (bodyMatch) setBody(bodyMatch[1]);

    setCurlInput('');
  };

  const handleSelectHistory = (item) => {
    setUrl(item.url);
    setMethod(item.method);
    setBody(item.body || '');
    setResponse(item.response || '');
  };

  const handleSendRequest = async () => {
    setLoading(true);
    setResponse('');

    const formattedHeaders = headers.reduce((acc, curr) => {
      if (curr.key && curr.value) acc[curr.key] = curr.value;
      return acc;
    }, {});

    try {
      const res = await axios.post(`${API_BASE_URL}/send`, {
        url,
        method,
        headers: formattedHeaders,
        body: method !== 'GET' && method !== 'DELETE' ? body : null
      });

      setResponse(typeof res.data === 'object' ? JSON.stringify(res.data, null, 2) : res.data);
    } catch (err) {
      const errorData = err.response?.data;
      setResponse(errorData ? JSON.stringify(errorData, null, 2) : `Network Execution Panic: ${err.message}`);
    } finally {
      setLoading(false);
      fetchHistory(); // Async sync updates logs background
    }
  };

  return (
    <div className="flex h-screen bg-zinc-950 text-zinc-100 font-sans antialiased overflow-hidden">
      {/* 🗂️ History Logs Subsystem */}
      <HistorySidebar history={history} onSelectHistory={handleSelectHistory} />

      {/* 🚀 Central Workspace Engine */}
      <div className="flex-1 flex flex-col p-6 gap-6 h-full overflow-hidden">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-zinc-100">ApiForge</h1>
            <p className="text-xs text-zinc-500 font-medium">Lightweight Layer API Proxy & Forwarding Core Layer</p>
          </div>
        </header>

        {/* 🛠️ Main Input Form Controls Component */}
        <RequestForm
          url={url} setUrl={setUrl}
          method={method} setMethod={setMethod}
          headers={headers} setHeaders={setHeaders}
          body={body} setBody={setBody}
          curlInput={curlInput} setCurlInput={setCurlInput}
          onImportCurl={handleImportCurl}
          onSend={handleSendRequest}
          loading={loading}
        />

        {/* 📺 Execution Response Display Panel */}
        <ResponseDisplay response={response} loading={loading} />
      </div>
    </div>
  );
}