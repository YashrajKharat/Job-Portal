import React, { useMemo } from "react";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader } from "../ui/table";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Trash2, Eye, MoreHorizontal, Building } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next"; // 🌍 Import i18next hook
import axios from "axios";
import { toast } from "react-toastify";
import { setAllAdminJobs } from "@/redux/jobSlice"; // Correct import

const AdminJobsTable = () => {
  const { allAdminJobs = [], searchJobByText = "" } = useSelector((store) => store.job);
  const { t } = useTranslation(); // Initialize translation
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // 🔍 Filtering Jobs based on search input
  const filteredJobs = useMemo(() => {
    return allAdminJobs.filter((job) =>
      job?.title?.toLowerCase().includes(searchJobByText.toLowerCase())
    );
  }, [allAdminJobs, searchJobByText]);

  // 🗑️ Delete Job Logic
  const deleteJob = async (jobId) => {
    if (window.confirm(t("adminJobsTable.confirmDelete"))) {
      try {
        await axios.post(`http://localhost:8000/api/v1/job/${jobId}`); // Correct DELETE method
        toast.success(t("adminJobs.deleteSuccess"));

        // Update Redux store by filtering out the deleted job
        dispatch(setAllAdminJobs(allAdminJobs.filter((job) => job._id !== jobId)));
      } catch (error) {
        toast.error(t("adminJobsTable.deleteError"));
      }
    }
  };

  return (
    <div className="overflow-x-auto bg-white shadow-md rounded-lg p-4">
      <Table className="w-full min-w-[600px] border border-gray-200 rounded-lg">
        <TableCaption className="text-gray-600 text-sm font-medium">
          {t("adminJobsTable.recentJobs")}
        </TableCaption>

        {/* Table Header */}
        <TableHeader className="bg-gray-100 text-gray-700">
          <TableHead className="p-4 text-left font-semibold">{t("adminJobsTable.companyName")}</TableHead>
          <TableHead className="p-4 text-left font-semibold">{t("adminJobsTable.jobTitle")}</TableHead>
          <TableHead className="p-4 text-left font-semibold">{t("adminJobsTable.date")}</TableHead>
          <TableHead className="p-4 text-left font-semibold">{t("adminJobsTable.action")}</TableHead>
        </TableHeader>

        {/* Table Body */}
        <TableBody>
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <tr
                key={job?._id || job?.title}
                className="border-b hover:bg-gray-50 transition duration-300 ease-in-out"
              >
                {/* 🏢 Company Name */}
                <TableCell className="p-4 flex items-center gap-2">
                  <Building className="w-5 h-5 text-gray-600 hover:text-blue-500 transition duration-300" />
                  <span className="text-gray-800 font-medium">{job?.company?.name || "N/A"}</span>
                </TableCell>

                {/* 📌 Job Title */}
                <TableCell className="p-4 font-semibold text-gray-800 hover:text-blue-500 transition duration-300">
                  {job?.title || "N/A"}
                </TableCell>

                {/* 📅 Date */}
                <TableCell className="p-4 text-gray-600">
                  {job?.createdAt ? new Date(job.createdAt).toLocaleDateString() : "N/A"}
                </TableCell>

                {/* 🎯 Actions */}
                <TableCell className="p-4">
                  <Popover>
                    <PopoverTrigger className="p-2 rounded-md hover:bg-gray-200 transition">
                      <MoreHorizontal className="text-gray-600 hover:text-blue-500 transition duration-300" />
                    </PopoverTrigger>
                    <PopoverContent className="w-48 bg-white shadow-lg rounded-lg p-3 border border-gray-200">
                      {/* 🗑️ Delete Job */}
                      <div
                        onClick={() => deleteJob(job._id)}
                        className="flex items-center gap-3 cursor-pointer hover:bg-gray-100 p-3 rounded-md transition"
                      >
                        <Trash2 className="w-5 text-red-500 hover:scale-110 transition-transform duration-300" />
                        <span className="text-red-500 font-medium">{t("adminJobs.delete")}</span>
                      </div>

                      {/* 👀 View Applicants */}
                      <div
                        onClick={() => navigate(`/admin/jobs/${job._id}/applicants`)}
                        className="flex items-center gap-3 cursor-pointer hover:bg-gray-100 p-3 rounded-md transition"
                      >
                        <Eye className="w-5 text-green-500 hover:scale-110 transition-transform duration-300" />
                        <span className="text-green-500 font-medium">{t("adminJobsTable.applicants")}</span>
                      </div>
                    </PopoverContent>
                  </Popover>
                </TableCell>
              </tr>
            ))
          ) : (
            <tr>
              <TableCell colSpan="4" className="text-center py-6 text-gray-600 text-lg">
                {t("adminJobsTable.noJobs")}
              </TableCell>
            </tr>
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default AdminJobsTable;