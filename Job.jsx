import React from "react";
import { Button } from "./ui/button";
import { Bookmark } from "lucide-react";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Job = ({ job }) => {
    const navigate = useNavigate();
    const { t } = useTranslation();

    const daysAgoFunction = (mongodbTime) => {
        const createdAt = new Date(mongodbTime);
        const currentTime = new Date();
        const timeDifference = currentTime - createdAt;
        return Math.floor(timeDifference / (1000 * 60 * 60 * 24));
    };

    return (
        <div className="p-5 rounded-lg shadow-lg bg-gradient-to-br from-gray-100 to-gray-200 border border-gray-300 w-full h-full flex flex-col justify-between transition-all duration-300 ease-in-out hover:shadow-xl hover:scale-[1.02]">
            {/* Header */}
            <div className="flex items-center justify-between">
                <p className="text-gray-600 text-sm">
                    {daysAgoFunction(job?.createdAt) === 0 
                        ? t("job.today") 
                        : `${daysAgoFunction(job?.createdAt)} ${t("job.daysAgo")}`}
                </p>
                <Button variant="ghost" size="icon" className="hover:text-[#3B82F6] transition-all">
                    <Bookmark className="w-5 h-5 text-gray-500" />
                </Button>
            </div>

            {/* Company Info */}
            <div className="flex items-center gap-2 my-2">
                <Avatar className="w-12 h-12 rounded-full shadow-md hover:scale-105 transition-all">
                    <AvatarImage src={job?.company?.logo} />
                </Avatar>
                <div>
                    <h1 className="text-sm font-semibold text-gray-800">{job?.company?.name}</h1>
                    <p className="text-xs text-gray-500">{t("job.location")}</p>
                </div>
            </div>

            {/* Job Title & Description */}
            <div className="mt-2 flex-1">
                <h1 className="font-bold text-lg bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">{job?.title}</h1>
                <p className="text-sm text-gray-700 line-clamp-3 min-h-[60px]">
                    {job?.description}
                </p>
            </div>

            {/* Job Tags */}
            <div className="flex flex-wrap gap-2 mt-3">
                <Badge variant="outline" className="text-blue-600 border-blue-600 bg-blue-100 hover:bg-blue-200">
                    {job?.position} {t("job.positions")}
                </Badge>
                <Badge variant="outline" className="text-yellow-500 border-yellow-500 bg-yellow-100 hover:bg-yellow-200">
                {t(`jobTypes.${job?.jobType?.toLowerCase()}`)}
                </Badge>
                <Badge variant="outline" className="text-green-600 border-green-600 bg-green-100 hover:bg-green-200">
                    {job?.salary} {t("job.lpa")}
                </Badge>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col md:flex-row justify-between mt-4 gap-2">
                <Button 
                    onClick={() => navigate(`/description/${job?._id}`)} 
                    className="w-full md:w-auto bg-gradient-to-r from-blue-500 to-blue-700 text-white hover:from-blue-600 hover:to-blue-800 transition-all hover:scale-105"
                >
                    {t("job.details")}
                </Button>
                <Button 
                    variant="outline" 
                    className="w-full md:w-auto border-blue-600 text-blue-600 hover:bg-blue-100 hover:scale-105 transition-all"
                >
                    {t("job.saveForLater")}
                </Button>
            </div>
        </div>
    );
};

export default Job;