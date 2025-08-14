import React, { useEffect, useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { useParams } from "react-router-dom";
import axios from "axios";
import { setSingleJob } from "@/redux/jobSlice";
import { useDispatch, useSelector } from "react-redux";
import { APPLICATION_API_END_POINT, JOB_API_END_POINT } from "@/utils/constant";
import { toast } from "sonner";
import { ChevronDown, ChevronUp } from "lucide-react";
import Navbar from "./ui/shared/Navbar";
import { useTranslation } from "react-i18next"; // Import i18next

const JobDescription = () => {
    const { id: jobId } = useParams();
    const dispatch = useDispatch();
    const { singleJob } = useSelector((store) => store.job);
    const { user } = useSelector((store) => store.auth);
    const { t } = useTranslation(); // Initialize translation

    const [isApplied, setIsApplied] = useState(false);
    const [isExpanded, setIsExpanded] = useState(false);

    // Fetch job details
    useEffect(() => {
        const fetchSingleJob = async () => {
            try {
                const res = await axios.post(
                    `${JOB_API_END_POINT}/get/${jobId}`,
                    {},
                    {
                        withCredentials: true,
                        headers: {
                            Authorization: `Bearer ${user?.token}`,
                        },
                    }
                );

                if (res.data.success) {
                    dispatch(setSingleJob(res.data.job));
                    setIsApplied(
                        res.data.job.applications.some(
                            (application) => application.applicant === user?._id
                        )
                    );
                }
            } catch (error) {
                console.error("Error fetching job:", error.response?.data?.message || error.message);
            }
        };

        fetchSingleJob();
    }, [jobId, dispatch, user?.token, user?._id]);

    // Handle job application
    const applyJobHandler = async () => {
        try {
            const res = await axios.get(`${APPLICATION_API_END_POINT}/apply/${jobId}`, {
                withCredentials: true,
            });

            if (res.data.success) {
                toast.success(res.data.message);
                setIsApplied(true);
                dispatch(setSingleJob({ ...singleJob, applications: [...singleJob.applications, { applicant: user?._id }] }));
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Something went wrong");
        }
    };

    return (
        <div>
            <Navbar/>
            <div className="min-h-screen w-full bg-gradient-to-r from-[#ECEAFF] to-[#F8F3FF] max-w-5xl mx-auto my-10 p-6 bg-white shadow-lg rounded-lg transition-all">
                <div className="flex items-center justify-between border-b pb-4">
                    {/* Job Details */}
                    <div>
                        <h1 className="font-bold text-2xl text-gray-800">{singleJob?.title || t("job.jobTitle")}</h1>
                        <div className="flex flex-wrap gap-2 mt-3">
                            <Badge variant="outline" className="text-blue-700 border-blue-700">
                                {singleJob?.position || t("job.notAvailable")} {t("job.positions")}
                            </Badge>
                            <Badge variant="outline" className="text-red-600 border-red-600">
                                {singleJob?.jobType || t("job.notAvailable")}
                            </Badge>
                            <Badge variant="outline" className="text-purple-700 border-purple-700">
                                {singleJob?.salary || t("job.notAvailable")} LPA
                            </Badge>
                        </div>
                    </div>

                    {/* Apply Button */}
                    <Button
                        onClick={!isApplied ? applyJobHandler : null}
                        disabled={isApplied}
                        className={`rounded-lg px-6 py-2 transition-all transform ${isApplied ? "bg-gray-500 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 active:scale-95"
                            }`}
                    >
                        {isApplied ? t("job.alreadyApplied") : t("job.applyNow")}
                    </Button>
                </div>

                {/* Collapsible Job Description */}
                <div className="mt-6">
                    <div
                        className="flex items-center justify-between cursor-pointer border-b pb-2"
                        onClick={() => setIsExpanded(!isExpanded)}
                    >
                        <h2 className="text-lg font-semibold text-gray-800">{t("job.jobDetails")}</h2>
                        {isExpanded ? <ChevronUp className="text-gray-600" /> : <ChevronDown className="text-gray-600" />}
                    </div>

                    {isExpanded && (
                        <div className="mt-4 space-y-3 text-gray-700">
                            <p>
                                <span className="font-bold">{t("job.role")}:</span> {singleJob?.title || t("job.notAvailable")}
                            </p>
                            <p>
                                <span className="font-bold">{t("job.location")}:</span> {singleJob?.location || t("job.notAvailable")}
                            </p>
                            <p>
                                <span className="font-bold">{t("job.description")}:</span> {singleJob?.description || t("job.notAvailable")}
                            </p>
                            <p>
                                <span className="font-bold">{t("job.experience")}:</span> {singleJob?.experienceLevel || t("job.notAvailable")} {t("job.years")}
                            </p>
                            <p>
                                <span className="font-bold">{t("job.salary")}:</span> {singleJob?.salary || t("job.notAvailable")} LPA
                            </p>
                            <p>
                                <span className="font-bold">{t("job.totalApplicants")}:</span> {singleJob?.applications?.length || 0}
                            </p>
                            <p>
                                <span className="font-bold">{t("job.postedDate")}:</span>{" "}
                                {singleJob?.createdAt
                                    ? new Date(singleJob.createdAt).toISOString().split("T")[0]
                                    : t("job.notAvailable")}
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default JobDescription;
