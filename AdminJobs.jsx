import React from "react";
import { Search, Plus } from "lucide-react"; // ✅ Icons for search & add job
import Navbar from "../ui/shared/Navbar";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setSearchJobByText } from "@/redux/jobSlice";
import AdminJobsTable from "./AdminJobsTable";
import useGetAllAdminJobs from "@/hooks/useGetAllAdminJobs";
import { useTranslation } from "react-i18next"; // 🌍 Import i18next hook

const AdminJobs = () => {
  useGetAllAdminJobs();
  const { t } = useTranslation(); // Initialize translation
  const navigate = useNavigate();
  const dispatch = useDispatch();

  return (
    <div className="min-h-screen w-full bg-gradient-to-r from-blue-50 to-purple-50">
      <Navbar />

      <div className="max-w-6xl mx-auto my-10 px-4">
        {/* 🔍 Search & Button Container */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 my-5">
          {/* 🏷 Search Field with Icon */}
          <div className="relative w-full sm:w-[300px]">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
            <Input
              className="w-full p-2 pl-10 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder={t("adminJobs.searchPlaceholder")}
              onChange={(e) => dispatch(setSearchJobByText(e.target.value))}
            />
          </div>

          {/* ➕ Add Job Button */}
          <Button
            onClick={() => navigate("/admin/jobs/create")}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white px-4 py-2 rounded-md shadow-lg transition-transform transform hover:scale-105"
          >
            <Plus className="w-4 h-4" />
            <span>{t("adminJobs.postNewJob")}</span>
          </Button>
        </div>

        {/* 📋 Jobs Table */}
        <div className="bg-white shadow-lg rounded-lg p-4">
          <AdminJobsTable />
        </div>
      </div>
    </div>
  );
};

export default AdminJobs;