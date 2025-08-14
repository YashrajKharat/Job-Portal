import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../ui/shared/Navbar";
import { Search, Calendar, Clock, Building } from "lucide-react";

const AdminDashboard = () => {
  const [records, setRecords] = useState([]);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/v1/attendance/records");
        setRecords(response.data.data);
      } catch (error) {
        console.error("❌ Error fetching records:", error);
      }
    };
    fetchAttendance();
  }, []);

  return (
    <div className="min-h-screen w-full bg-gradient-to-r from-[#ECEAFF] to-[#F8F3FF]">
      <Navbar />
      <div className="p-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-700 mb-4">Attendance Records</h2>
        
        {/* Search Filter */}
        <div className="relative w-full max-w-md mb-6">
          <Search className="absolute left-3 top-3 text-gray-500" size={20} />
          <input
            type="text"
            placeholder="Search by laborer name..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Attendance Table */}
        <div className="overflow-x-auto bg-white shadow-lg rounded-lg p-4">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-700">
                <th className="p-3">Laborer</th>
                <th className="p-3">Company</th>
                <th className="p-3">Date</th>
                <th className="p-3">Time</th>
              </tr>
            </thead>
            <tbody>
              {records.filter((record) => record.laborerName.toLowerCase().includes(filter.toLowerCase())).map((record) => (
                <tr key={record._id} className="border-b hover:bg-gray-50 transition">
                  <td className="p-3 flex items-center gap-2 font-semibold text-gray-700">
                    <Building className="text-blue-500" size={18} /> {record.laborerName}
                  </td>
                  <td className="p-3 text-gray-600">{record.companyId}</td>
                  <td className="p-3 text-gray-600 flex items-center gap-2">
                    <Calendar className="text-green-500" size={18} /> {new Date(record.timestamp).toLocaleDateString()}
                  </td>
                  <td className="p-3 text-gray-600 flex items-center gap-2">
                    <Clock className="text-red-500" size={18} /> {new Date(record.timestamp).toLocaleTimeString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;