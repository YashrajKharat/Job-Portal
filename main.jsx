import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";  // ✅ Import BrowserRouter
import App from "./App.jsx";
import "./index.css";
import { Toaster } from "sonner";
import { Provider } from "react-redux";
import store from "./redux/store.js";
import { persistStore } from "redux-persist";
import { PersistGate } from "redux-persist/integration/react";
// import React, { useState } from "react";

const persistor = persistStore(store);
const root = document.getElementById("root");

if (root) {
  createRoot(root).render(
    <React.StrictMode>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
            <App />
        </PersistGate>
      </Provider>
      <Toaster />
    </React.StrictMode>
  );
} else {
  console.error("Root element not found");
}
import QRScanner from "./components/QRScanner";
const p = () => {
  const [scannedData, setScannedData] = useState(null);

  const handleScan = async (data) => {
    setScannedData(data);

    try {
      const response = await fetch("http://localhost:5000/api/mark-attendance", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      alert(result.message); // Show success or failure message
    } catch (error) {
      console.error("Error marking attendance:", error);
    }
  };

  return (
    <div className="flex flex-col items-center p-6">
      <h1 className="text-2xl font-bold">QR Code Attendance</h1>
      <QRScanner onScan={handleScan} />
      {scannedData && (
        <div className="mt-4 p-2 border rounded bg-gray-100">
          <p className="text-green-600 font-medium">Scanned Data:</p>
          <p><strong>Company ID:</strong> {scannedData.companyId}</p>
          <p><strong>Timestamp:</strong> {new Date(scannedData.timestamp).toLocaleString()}</p>
        </div>
      )}
    </div>
  );
};

export default p;

