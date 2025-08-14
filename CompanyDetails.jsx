import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Navbar from "./ui/shared/Navbar";
import { ATTENDANCE_API_END_POINT, COMPANY_API_END_POINT } from "@/utils/constant";
import { ChevronDown, ChevronUp, Search, Calendar, Info } from "lucide-react";
import { useTranslation } from "react-i18next";

const CompanyDetails = () => {
  const { t } = useTranslation();
  const { companyId } = useParams();
  const [company, setCompany] = useState(null);
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [filteredRecords, setFilteredRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [searchName, setSearchName] = useState("");
  const [isDetailsExpanded, setIsDetailsExpanded] = useState(true);
  const [isAttendanceExpanded, setIsAttendanceExpanded] = useState(true);

  // Fetch company and attendance data
  useEffect(() => {
    const fetchCompanyData = async () => {
      try {
        const companyRes = await axios.get(`${COMPANY_API_END_POINT}/get/${companyId}`, {
          withCredentials: true,
        });
        setCompany(companyRes.data.company);
      } catch (err) {
        console.error("❌ Error fetching company:", err);
        setError(t("error.fetchingCompany"));
      }
    };

    const fetchAttendanceData = async () => {
      try {
        const attendanceRes = await axios.get(
          `${ATTENDANCE_API_END_POINT}/company/${companyId}`,
          { withCredentials: true }
        );
        const records = attendanceRes.data?.data || [];
        setAttendanceRecords(records);
        setFilteredRecords(records);
      } catch (err) {
        console.error("❌ Error fetching attendance:", err);
        setError(t("error.noAttendance"));
      } finally {
        setLoading(false);
      }
    };

    if (companyId) {
      fetchCompanyData();
      fetchAttendanceData();
    } else {
      setError(t("error.invalidCompanyId"));
      setLoading(false);
    }
  }, [companyId, t]);

  // Filter attendance records by selected date and name
  useEffect(() => {
    let filtered = attendanceRecords;

    if (selectedDate) {
      filtered = filtered.filter(
        (record) => new Date(record.timestamp).toISOString().split("T")[0] === selectedDate
      );
    }

    if (searchName) {
      filtered = filtered.filter((record) =>
        record.laborerName.toLowerCase().includes(searchName.toLowerCase())
      );
    }

    setFilteredRecords(filtered);
  }, [selectedDate, searchName, attendanceRecords]);

  if (loading) return <p className="text-center text-gray-500">{t("loading.companyDetails")}</p>;

  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className="min-h-screen w-full bg-gradient-to-r from-[#F9FAFB] to-[#F3F4F6]">
      <Navbar />

      <div className="mt-6 border border-gray-300 max-w-5xl mx-auto p-6 rounded-lg bg-white shadow-lg">
        {/* Company Details Section */}
        <div className="border-b pb-4 mb-6">
          <div
            className="flex items-center justify-between cursor-pointer transition-all duration-300 hover:bg-gray-100 p-3 rounded-md"
            onClick={() => setIsDetailsExpanded(!isDetailsExpanded)}
          >
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Info className="w-5 h-5 text-blue-500" />
              {t("company.details")}
            </h2>
            {isDetailsExpanded ? (
              <ChevronUp className="text-gray-600 transition-transform transform rotate-180" />
            ) : (
              <ChevronDown className="text-gray-600 transition-transform transform rotate-0" />
            )}
          </div>

          {isDetailsExpanded && (
            <div className="mt-4 text-gray-700 space-y-2 animate-fade-in">
              <p>
                <span className="font-semibold">{t("company.name")}:</span>{" "}
                {company?.name || t("company.unknown")}
              </p>
              <p>
                <span className="font-semibold">{t("company.id")}:</span> {company?._id || "N/A"}
              </p>
              <p>
                <span className="font-semibold">{t("company.createdAt")}:</span>{" "}
                {company?.createdAt
                  ? new Date(company.createdAt).toLocaleDateString()
                  : "N/A"}
              </p>
              <p>
                <span className="font-semibold">{t("company.description")}:</span>{" "}
                {company?.description || t("company.noDescription")}
              </p>
            </div>
          )}
        </div>

        {/* Attendance Records Section */}
        <div className="border-b pb-4">
          <div
            className="flex items-center justify-between cursor-pointer transition-all duration-300 hover:bg-gray-100 p-3 rounded-md"
            onClick={() => setIsAttendanceExpanded(!isAttendanceExpanded)}
          >
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Calendar className="w-5 h-5 text-green-500" />
              {t("attendance.records")}
            </h3>
            {isAttendanceExpanded ? (
              <ChevronUp className="text-gray-600 transition-transform transform rotate-180" />
            ) : (
              <ChevronDown className="text-gray-600 transition-transform transform rotate-0" />
            )}
          </div>

          {isAttendanceExpanded && (
            <div className="animate-fade-in">
              {/* Filters */}
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                  <label className="font-semibold">{t("attendance.filterByDate")}:</label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="border border-gray-300 p-2 rounded"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Search className="text-gray-500" />
                  <input
                    type="text"
                    placeholder={t("attendance.searchByName")}
                    value={searchName}
                    onChange={(e) => setSearchName(e.target.value)}
                    className="border border-gray-300 p-2 rounded w-64"
                  />
                </div>
                {selectedDate && (
                  <button
                    onClick={() => setSelectedDate("")}
                    className="bg-red-500 text-white px-4 py-2 rounded"
                  >
                    {t("attendance.clearFilter")}
                  </button>
                )}
              </div>

              {/* Attendance Table */}
              <div className="overflow-x-auto mt-4">
                <table className="w-full border border-gray-300 rounded-lg shadow-md">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border p-3 text-left">{t("attendance.laborerName")}</th>
                      <th className="border p-3 text-left">{t("attendance.date")}</th>
                      <th className="border p-3 text-left">{t("attendance.timeScanned")}</th>
                      <th className="border p-3 text-left">{t("attendance.status")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRecords.length > 0 ? (
                      filteredRecords.map((record) => {
                        const scannedTime = new Date(record.timestamp);
                        return (
                          <tr key={record._id} className="border text-gray-700 hover:bg-gray-50">
                            <td className="p-3">{record.laborerName}</td>
                            <td className="p-3">{scannedTime.toLocaleDateString()}</td>
                            <td className="p-3">{scannedTime.toLocaleTimeString()}</td>
                            <td
                              className={`p-3 font-bold ${
                                record.status === "Late"
                                  ? "text-orange-500"
                                  : record.status === "Absent"
                                  ? "text-red-500"
                                  : "text-green-500"
                              }`}
                            >
                              {record.status || "N/A"}
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan="4" className="text-center py-4 text-gray-600">
                          {selectedDate || searchName
                            ? t("attendance.noRecordsForFilter")
                            : t("attendance.noRecords")}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CompanyDetails;