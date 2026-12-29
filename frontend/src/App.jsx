
import { useEffect, useState } from "react";
import { checkBackendHealth } from "./services/api";

function App() {
  const [backendStatus, setBackendStatus] = useState("checking");
  const [backendMessage, setBackendMessage] = useState("");

  useEffect(() => {
    async function connectBackend() {
      try {
        const data = await checkBackendHealth();

        setBackendStatus("connected");
        setBackendMessage(data.status);
      } catch (error) {
        setBackendStatus("disconnected");
        setBackendMessage(error.message);
      }
    }

    connectBackend();
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
      <div className="w-full max-w-xl rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-xl">
        <h1 className="text-4xl font-bold tracking-tight">
          RealityCheck
        </h1>

        <p className="mt-3 text-slate-400">
          Keep your original project vision aligned with actual development.
        </p>

        <div className="mt-8 rounded-xl border border-slate-700 bg-slate-800 p-5">
          <h2 className="text-lg font-semibold">
            Backend Connection
          </h2>

          <div className="mt-3 flex items-center gap-3">
            <span
              className={`h-3 w-3 rounded-full ${
                backendStatus === "connected"
                  ? "bg-green-500"
                  : backendStatus === "disconnected"
                    ? "bg-red-500"
                    : "bg-yellow-400"
              }`}
            />

            <span className="font-medium capitalize">
              {backendStatus}
            </span>
          </div>

          <p className="mt-3 text-sm text-slate-400">
            {backendMessage || "Checking backend connection..."}
          </p>
        </div>
      </div>
    </main>
  );
}

export default App;
