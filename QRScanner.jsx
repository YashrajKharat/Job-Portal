import React, { useState, useEffect } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";
import Navbar from "./ui/shared/Navbar";
import axios from "axios";
import { useSelector } from "react-redux";
import { Camera, CheckCircle, AlertTriangle, Loader } from "lucide-react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

const QRScanner = () => {
  const { t } = useTranslation();
  const { user } = useSelector((store) => store.auth);
  const [scanResult, setScanResult] = useState(null);
  const [alreadyMarked, setAlreadyMarked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    if (!user || user.role !== "Student") return;

    const checkAttendance = async () => {
      try {
        const response = await axios.get(`http://localhost:8000/api/v1/attendance/check/${user._id}`);
        setAlreadyMarked(response.data.alreadyMarked);
      } catch (error) {
        console.error("❌ Error checking attendance:", error);
        setErrorMessage(t("qrScanner.failedToMarkAttendance"));
      }
    };

    checkAttendance();
  }, [user, t]);

  useEffect(() => {
    if (alreadyMarked) return;

    const scanner = new Html5QrcodeScanner("qr-scanner", {
      fps: 10,
      qrbox: { width: 250, height: 250 },
    });

    let isScanComplete = false;

    scanner.render(
      (decodedText) => {
        if (isScanComplete) return;

        try {
          const qrData = JSON.parse(decodedText);
          if (!user || user.role !== "Student") {
            alert(t("qrScanner.onlyLaborers"));
            return;
          }

          const scannedTimestamp = new Date().toISOString();
          const attendanceData = { ...qrData, laborerId: user._id, timestamp: scannedTimestamp };

          setScanResult(attendanceData);
          sendAttendanceData(attendanceData);

          isScanComplete = true;
          scanner.clear();
        } catch (error) {
          setErrorMessage(t("qrScanner.invalidQrCode"));
        }
      },
      (error) => {
        console.error("QR Scan Error:", error);
      }
    );

    return () => scanner.clear();
  }, [user, alreadyMarked, t]);

  const sendAttendanceData = async (data) => {
    if (!data.companyId) {
      setErrorMessage(t("qrScanner.invalidQrCode"));
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post("http://localhost:8000/api/v1/attendance/markattendance", data, {
        headers: { "Content-Type": "application/json" },
      });
      alert(response.data.message);
      setAlreadyMarked(true);
    } catch (error) {
      setErrorMessage(error.response?.data?.message || t("qrScanner.failedToMarkAttendance"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      className="min-h-screen w-full bg-gradient-to-br from-white via-[#e0f2fe] to-[#90cdf4]"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 1 }}
    >
      <Navbar />
      <div className="flex flex-col items-center mt-10 px-4">
        <motion.h2
          className="text-2xl font-bold text-gray-800 flex items-center gap-2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Camera className="text-blue-600" /> {t("qrScanner.scanQrCode")}
        </motion.h2>

        {alreadyMarked ? (
          <motion.p
            className="text-red-500 font-bold mt-4 bg-red-100 px-4 py-2 rounded-lg shadow-md flex items-center gap-2 border border-red-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <AlertTriangle className="text-red-600" /> {t("qrScanner.attendanceAlreadyMarked")}
          </motion.p>
        ) : (
          <motion.div
            id="qr-scanner"
            className="mt-6 border-2 border-gray-300 p-4 rounded-lg shadow-lg bg-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          ></motion.div>
        )}

        {loading && (
          <motion.div
            className="flex items-center gap-2 text-blue-600 font-semibold mt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Loader className="animate-spin" /> {t("qrScanner.markingAttendance")}
          </motion.div>
        )}

        {errorMessage && (
          <motion.p
            className="text-red-500 font-bold mt-4 bg-red-100 px-4 py-2 rounded-lg shadow-md border border-red-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {errorMessage}
          </motion.p>
        )}

        {scanResult && (
          <motion.div
            className="mt-6 p-4 border border-gray-300 rounded-lg shadow-md bg-white max-w-md w-full"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
              <CheckCircle className="text-green-600" /> {t("qrScanner.scanDetails")}
            </h3>
            <div className="mt-2 text-gray-600 text-sm">
              <p>
                <strong>{t("qrScanner.companyId")}:</strong> {scanResult.companyId}
              </p>
              <p>
                <strong>{t("qrScanner.laborerId")}:</strong> {scanResult.laborerId}
              </p>
              <p>
                <strong>{t("qrScanner.scannedTime")}:</strong> {new Date(scanResult.timestamp).toLocaleString()}
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default QRScanner;