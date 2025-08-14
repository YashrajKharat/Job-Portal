import React from 'react';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const LatestJobCards = ({ job }) => {
    const navigate = useNavigate();
    const { t } = useTranslation();

    return (
        <div
            onClick={() => navigate(`/description/${job._id}`)} 
            className="p-5 border rounded-2xl shadow-lg bg-gradient-to-br from-[#E0F7FA] to-[#E3F2FD] cursor-pointer transition-all duration-300 ease-in-out hover:shadow-xl hover:scale-[1.02]"
            aria-label={t("jobCard.viewDetails") + job?.title} // Accessibility improvement
        >
            {/* Company Info */}
            <div>
                <h1 className="text-lg font-semibold text-gray-900">
                    {job?.company?.name || t("jobCard.noCompanyName")}
                </h1>
                <p className="text-gray-600 text-sm">
                    {t("jobCard.location")}
                </p>
            </div>

            {/* Job Title & Description */}
            <div className="mt-2">
                <h1 className="text-xl font-semibold text-[#2563EB]">
                    {job?.title || t("jobCard.noJobTitle")}
                </h1>
                <p className="text-gray-700 line-clamp-2 min-h-[40px]">
                    {job?.description || t("jobCard.noDescription")}
                </p>
            </div>

            {/* Job Tags */}
            <div className="flex flex-wrap gap-2 mt-3">
                <Badge variant="outline" className="text-[#2563EB] border-[#2563EB] bg-[#EFF6FF] hover:bg-[#DBEAFE] transition-all">
                    {job?.position} {t("jobCard.positions")}
                </Badge>
                <Badge variant="outline" className="text-[#F59E0B] border-[#F59E0B] bg-[#FEF3C7] hover:bg-[#FDE68A] transition-all">
                    {t(`jobTypes.${job?.jobType?.toLowerCase()}`)}
                </Badge>
                <Badge variant="outline" className="text-[#059669] border-[#059669] bg-[#D1FAE5] hover:bg-[#A7F3D0] transition-all">
                    {job?.salary ? `${job?.salary} LPA` : t("jobCard.noSalary")}
                </Badge>
            </div>
        </div>
    );
};

export default LatestJobCards;
