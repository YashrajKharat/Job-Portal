import React, { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import Navbar from "../ui/shared/Navbar";
import { useTranslation } from "react-i18next"; // 🎯 i18n Hook

const QRGenerator = () => {
  const { t } = useTranslation(); // ✅ Use translation hook
  const [companyId, setCompanyId] = useState("");
  const [qrData, setQrData] = useState("");

  const generateQRCode = () => {
    if (!companyId.trim()) {
      alert(t("qrGenerator.enterCompanyId"));
      return;
    }
    const timestamp = new Date().toISOString();
    const qrData = JSON.stringify({ companyId: companyId.trim(), timestamp });
    setQrData(qrData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-50 to-purple-50">
      <Navbar />
      <div className="flex flex-col items-center p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">{t("qrGenerator.title")}</h2>
        <input
          type="text"
          placeholder={t("qrGenerator.enterCompanyId")}
          value={companyId}
          onChange={(e) => setCompanyId(e.target.value)}
          className="w-full max-w-md p-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={generateQRCode}
          className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-md shadow-md transition-transform transform hover:scale-105"
        >
          {t("qrGenerator.generateButton")}
        </button>
        {qrData && (
          <div className="mt-6 p-4 bg-white shadow-lg rounded-lg">
            <QRCodeCanvas value={qrData} className="w-40 h-40" />
            <p className="mt-2 text-sm text-gray-600">{t("qrGenerator.qrGenerated")}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default QRGenerator;