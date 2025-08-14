import React from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { MoreHorizontal, Mail, Phone, FileText, MessageCircle } from "lucide-react";
import { useSelector } from "react-redux";
import axios from "axios";
import { APPLICATION_API_END_POINT } from "@/utils/constant";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const shortlistingStatus = ["accepted", "rejected"];

const ApplicantsTable = () => {
  const { applicants, loading } = useSelector((store) => store.application);
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const { t } = useTranslation(); // 🎯 Using i18n hook

  // Handle status update
  const statusHandler = async (status, id) => {
    try {
      const res = await axios.post(
        `${APPLICATION_API_END_POINT}/status/${id}/update`,
        { status },
        { withCredentials: true }
      );
      if (res.data.success) {
        toast.success(t("statusUpdated"));
      }
    } catch (error) {
      toast.error(t("statusUpdateFailed"));
      console.error(error);
    }
  };

  // Handle chat navigation
  const handleChatClick = (senderId, receiverId) => {
    if (!senderId || !receiverId) {
      console.error("Sender or Receiver ID is missing");
      return;
    }
    navigate(`/chat/${senderId}/${receiverId}`);
  };

  return (
    <div className="min-h-screen w-full">
      <div className="overflow-x-auto bg-white shadow-md rounded-lg p-4">
        <Table className="w-full min-w-[900px] border border-gray-200 rounded-lg">
          <TableCaption className="text-gray-500 text-sm">
            {t("applicantsTable.recentApplicants")}
          </TableCaption>

          {/* Table Header */}
          <TableHeader className="bg-gray-100 text-gray-700">
            <TableRow>
              <TableHead className="p-3 w-[180px]">{t("applicantsTable.fullName")}</TableHead>
              <TableHead className="p-3 w-[220px]">{t("applicantsTable.email")}</TableHead>
              <TableHead className="p-3 w-[180px]">{t("applicantsTable.contact")}</TableHead>
              <TableHead className="p-3 w-[140px]">{t("applicantsTable.resume")}</TableHead>
              <TableHead className="p-3 w-[140px]">{t("applicantsTable.date")}</TableHead>
              <TableHead className="p-3 w-[140px]">{t("applicantsTable.action")}</TableHead>
              <TableHead className="p-3 w-[140px] text-center">{t("applicantsTable.chat")}</TableHead>
            </TableRow>
          </TableHeader>

          {/* Table Body */}
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan="7" className="text-center py-4 text-gray-500">
                  {t("applicantsTable.loading")}
                </TableCell>
              </TableRow>
            ) : applicants?.applications?.length > 0 ? (
              applicants.applications.map((item) => (
                <TableRow
                  key={item._id}
                  className="border-b hover:bg-gray-50 transition duration-200"
                >
                  <TableCell className="p-3 font-semibold whitespace-nowrap">
                    {item?.applicant?.fullname || "N/A"}
                  </TableCell>
                  <TableCell className="p-3 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-gray-600" />
                      {item?.applicant?.email || "N/A"}
                    </div>
                  </TableCell>
                  <TableCell className="p-3 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-gray-600" />
                      {item?.applicant?.phoneNumber || "N/A"}
                    </div>
                  </TableCell>
                  <TableCell className="p-3 whitespace-nowrap">
                    {item?.applicant?.profile?.resume ? (
                      <a
                        className="text-blue-500 font-medium hover:underline flex items-center gap-2"
                        href={item?.applicant?.profile?.resume}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FileText className="w-4 h-4" />
                        {item?.applicant?.profile?.resumeOrignalName || t("Resume")}
                      </a>
                    ) : (
                      <span className="text-gray-500">N/A</span>
                    )}
                  </TableCell>
                  <TableCell className="p-3 whitespace-nowrap">
                    {item?.createdAt ? new Date(item.createdAt).toLocaleDateString() : "N/A"}
                  </TableCell>
                  <TableCell className="p-3 whitespace-nowrap">
                    <Popover>
                      <PopoverTrigger className="p-2 rounded-md hover:bg-gray-200 transition">
                        <MoreHorizontal className="text-gray-600" />
                      </PopoverTrigger>
                      <PopoverContent className="w-44 bg-white shadow-lg rounded-lg p-2">
                        {shortlistingStatus.map((status) => (
                          <div
                            key={status}
                            onClick={() => statusHandler(status, item._id)}
                            className="p-2 cursor-pointer hover:bg-gray-100 transition"
                          >
                            {t(`applicantsTable.${status}`)}
                          </div>
                        ))}
                      </PopoverContent>
                    </Popover>
                  </TableCell>
                  <TableCell className="p-3 text-center">
                    <button
                      className={`text-blue-500 font-medium flex items-center gap-2 ${
                        item?.status !== "Accepted"
                          ? "opacity-50 cursor-not-allowed"
                          : "hover:underline"
                      }`}
                      onClick={() =>
                        item?.status === "Accepted" &&
                        handleChatClick(user?._id, item?.applicant?._id)
                      }
                      disabled={item?.status !== "Accepted"}
                    >
                      <MessageCircle className="w-4 h-4" />
                      {t("applicantsTable.chat")}
                    </button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan="7" className="text-center text-gray-500">
                  {t("applicantsTable.noApplicants")}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default ApplicantsTable;