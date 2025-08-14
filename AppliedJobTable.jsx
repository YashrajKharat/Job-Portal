import React from "react";
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "./ui/table";
import { Badge } from "./ui/badge";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import i18n from "../i18n"; // Import i18n for changing language
import { useNavigate } from "react-router-dom";

const AppliedJobTable = () => {
    const { t } = useTranslation(); // Translation Hook
    const { allAppliedJobs } = useSelector((store) => store.job);
    const navigate = useNavigate(); // Hook to navigate to different routes

    return (
        <div className="w-full px-4 sm:px-6 lg:px-8">

            <div className="overflow-x-auto rounded-lg shadow-md bg-white">
                <Table className="w-full min-w-max">
                    <TableCaption className="text-lg font-semibold text-gray-700">
                        {t("appliedJobs.listCaption")}
                    </TableCaption>
                    <TableHeader>
                        <TableRow className="bg-gray-100">
                            <TableHead className="px-4 py-3 text-left">{t("appliedJobs.date")}</TableHead>
                            <TableHead className="px-4 py-3 text-left">{t("appliedJobs.jobRole")}</TableHead>
                            <TableHead className="px-4 py-3 text-left">{t("appliedJobs.company")}</TableHead>
                            <TableHead className="px-4 py-3 text-right">{t("appliedJobs.status")}</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {(!allAppliedJobs || allAppliedJobs.length === 0) ? (
                            <TableRow>
                                <TableCell colSpan="4" className="text-center py-4 text-gray-600">
                                    {t("appliedJobs.noJobs")}
                                </TableCell>
                            </TableRow>
                        ) : (
                            allAppliedJobs.map((appliedJob) => {
                                if (!appliedJob || !appliedJob.job) return null; // ✅ Skip invalid entries

                                return (
                                    <TableRow
                                        key={appliedJob?._id}
                                        className="border-b hover:bg-gray-50 transition-all"
                                    >
                                        <TableCell className="px-4 py-3 text-sm text-gray-700">
                                            {appliedJob.createdAt ? appliedJob.createdAt.split("T")[0] : "N/A"}
                                        </TableCell>
                                        <TableCell className="px-4 py-3 font-medium text-gray-900">
                                            {appliedJob.job?.title || t("appliedJobs.unknown")}
                                        </TableCell>
                                        <TableCell className="px-4 py-3 text-gray-700">
                                            {appliedJob.job?.company?.name || t("appliedJobs.unknown")}
                                        </TableCell>
                                        <TableCell className="px-4 py-3 text-right">
                                            {appliedJob?.status === "Accepted" ? (
                                                <button
                                                    onClick={() => navigate(`/chat/67ed0bf3b0c5c897995eb42e/67b3bba12d952633fdf02920`)}
                                                    className="text-xs bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-md transition-all"
                                                >
                                                    {t("appliedJobs.chatButton")}
                                                </button>
                                            ) : (
                                                <Badge
                                                    className={`px-3 py-1 text-xs font-medium rounded-md ${appliedJob?.status === "Rejected"
                                                            ? "bg-red-500 text-white"
                                                            : appliedJob?.status === "Pending"
                                                                ? "bg-gray-400 text-white"
                                                                : "bg-green-500 text-white"
                                                        }`}
                                                >
                                                    {t(`appliedJobs.status${appliedJob?.status}`) || t("appliedJobs.unknown")}
                                                </Badge>
                                            )}
                                        </TableCell>

                                    </TableRow>
                                );
                            })
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
};

export default AppliedJobTable;
