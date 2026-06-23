import { useEffect, useState } from "react";

function App() {
  const [url, setUrl] = useState("");
  const [method, setMethod] = useState("GET");
  const [body, setBody] = useState("");

  const [headers, setHeaders] = useState([{ key: "", value: "" }]);

  const [activeTab, setActiveTab] = useState("body");

  const [response, setResponse] = useState("");
  const [status, setStatus] = useState(null);
  const [time, setTime] = useState(null);

  const [history, setHistory] = useState([]);
  const [curlInput, setCurlInput] = useState("");

  useEffect(() => {
    fetch("http://localhost:8080/api/history")
      .then(res => res.json())
      .then(data => setHistory(data));
  }, []);

  const buildHeadersObject = () => {
    const obj = {};
    headers.forEach(h => {
      if (h.key) obj[h.key] = h.value;
    });
    return obj;
  };

  // 🔥 Send request
  const sendRequest = async () => {
    const start = Date.now();

    const res = await fetch("http://localhost:8080/api/request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        url,
        method,
        body,
        headers: buildHeadersObject()
      })
    });

    const text = await res.text();

    setResponse(text);
    setStatus(res.status);
    setTime(Date.now() - start);

    // refresh history
    fetch("http://localhost:8080/api/history")
      .then(res => res.json())
      .then(data => setHistory(data));
  };

  // 🔥 Load from history
  const loadRequest = (item) => {
    setUrl(item.url);
    setMethod(item.method);
    setBody(item.body || "");
  };

  // 🔥 Parse cURL
  const parseCurl = (curl) => {
    const methodMatch = curl.match(/-X (\w+)/);
    const method = methodMatch ? methodMatch[1] : "GET";

    const urlMatch = curl.match(/curl\s+'?([^'\s]+)/);
    const url = urlMatch ? urlMatch[1] : "";

    const headers = [...curl.matchAll(/-H "([^:]+): (.+)"/g)]
      .map(match => ({
        key: match[1],
        value: match[2]
      }));

    const bodyMatch = curl.match(/-d '(.+)'/);
    const body = bodyMatch ? bodyMatch[1] : "";

    return { method, url, headers, body };
  };

  // 🔥 Handle cURL import
  const handleImportCurl = () => {
    const parsed = parseCurl(curlInput);

    setMethod(parsed.method);
    setUrl(parsed.url);
    setBody(parsed.body);

    if (parsed.headers.length > 0) {
      setHeaders(parsed.headers);
    }

    alert("✅ cURL imported!");
  };

  // 🔥 Pretty JSON
  const formatJSON = (text) => {
    try {
      return JSON.stringify(JSON.parse(text), null, 2);
    } catch {
      return text;
    }
  };

  return (
    <div className="flex h-screen bg-gray-900 text-white">

      {/* 🔥 Sidebar */}
      <div className="w-1/4 bg-gray-950 p-3 overflow-y-auto">
        <h2 className="text-lg mb-3">History</h2>

        {history.map(item => (
          <div
            key={item.id}
            onClick={() => loadRequest(item)}
            className="p-2 mb-2 bg-gray-800 rounded cursor-pointer hover:bg-gray-700"
          >
            <div className="flex justify-between">
              <span className="text-green-400 text-sm">{item.method}</span>
              <span className={`text-xs ${
                item.statusCode === 200 ? "text-green-400" : "text-red-400"
              }`}>
                {item.statusCode}
              </span>
            </div>
            <div className="text-xs truncate">{item.url}</div>
          </div>
        ))}
      </div>

      {/* 🔥 Main */}
      <div className="flex-1 p-4">

        {/* Top bar */}
        <div className="flex gap-2 mb-3">
          <select
            value={method}
            onChange={e => setMethod(e.target.value)}
            className="bg-gray-800 p-2 rounded"
          >
            {["GET", "POST", "PUT", "DELETE", "PATCH"].map(m => (
              <option key={m}>{m}</option>
            ))}
          </select>

          <input
            value={url}
            onChange={e => setUrl(e.target.value)}
            className="flex-1 p-2 rounded bg-gray-800"
            placeholder="Enter API URL"
          />

          <button
            onClick={sendRequest}
            className="bg-blue-600 px-4 rounded hover:bg-blue-700"
          >
            Send
          </button>
        </div>

        {/* cURL import */}
        <div className="mb-3">
          <textarea
            value={curlInput}
            onChange={(e) => setCurlInput(e.target.value)}
            className="w-full h-24 bg-gray-800 p-2 rounded"
            placeholder="Paste curl command..."
          />
          <button
            onClick={handleImportCurl}
            className="mt-2 bg-purple-600 px-3 py-1 rounded"
          >
            Import cURL
          </button>
        </div>

        {/* 🔥 Tabs */}
        <div className="flex gap-4 border-b border-gray-700 mb-3">
          <button
            onClick={() => setActiveTab("body")}
            className={activeTab === "body" ? "border-b-2 border-blue-500" : ""}
          >
            Body
          </button>

          <button
            onClick={() => setActiveTab("headers")}
            className={activeTab === "headers" ? "border-b-2 border-blue-500" : ""}
          >
            Headers
          </button>
        </div>

        {/* 🔥 Body Tab */}
        {activeTab === "body" && (
          <textarea
            value={body}
            onChange={e => setBody(e.target.value)}
            className="w-full h-32 bg-gray-800 p-2 rounded mb-3"
            placeholder="Request body..."
          />
        )}

        {/* 🔥 Headers Tab */}
        {activeTab === "headers" && (
          <div className="mb-3">
            {headers.map((h, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <input
                  placeholder="Key"
                  value={h.key}
                  onChange={(e) => {
                    const newHeaders = [...headers];
                    newHeaders[index].key = e.target.value;
                    setHeaders(newHeaders);
                  }}
                  className="flex-1 p-2 bg-gray-800 rounded"
                />

                <input
                  placeholder="Value"
                  value={h.value}
                  onChange={(e) => {
                    const newHeaders = [...headers];
                    newHeaders[index].value = e.target.value;
                    setHeaders(newHeaders);
                  }}
                  className="flex-1 p-2 bg-gray-800 rounded"
                />

                <button
                  onClick={() => {
                    setHeaders(headers.filter((_, i) => i !== index));
                  }}
                  className="bg-red-600 px-2 rounded"
                >
                  X
                </button>
              </div>
            ))}

            <button
              onClick={() =>
                setHeaders([...headers, { key: "", value: "" }])
              }
              className="bg-green-600 px-3 py-1 rounded"
            >
              + Add Header
            </button>
          </div>
        )}

        {/* Response header */}
        <div className="flex gap-4 mb-2">
          {status && (
            <span className={`px-2 py-1 rounded ${
              status === 200 ? "bg-green-600" : "bg-red-600"
            }`}>
              {status}
            </span>
          )}
          {time && <span>{time} ms</span>}
        </div>

        {/* Response */}
        <pre className="bg-gray-800 p-3 rounded h-64 overflow-auto text-green-400 text-sm">
          {formatJSON(response)}
        </pre>

      </div>
    </div>
  );
}

export default App;