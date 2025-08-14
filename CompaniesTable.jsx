import React, { useMemo } from "react";
import { Avatar, AvatarImage } from "../ui/avatar";
import { Edit2, Eye, Trash2 } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import axios from "axios";
import { toast } from "react-toastify";
import { setCompanies } from "@/redux/companySlice";

const CompaniesTable = () => {
  const { t } = useTranslation();
  const { companies = [], searchCompanyByText } = useSelector((store) => store.company);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const filteredCompanies = useMemo(() => {
    return companies.filter((company) =>
      company?.name?.toLowerCase().includes(searchCompanyByText.toLowerCase())
    );
  }, [companies, searchCompanyByText]);

  const deleteCompany = async (companyId) => {
    if (window.confirm(t("companies.confirmDelete"))) {
      try {
        await axios.post(`http://localhost:8000/api/v1/company/${companyId}`);
        toast.success(t("companies.deleteSuccess"));
        const updatedCompanies = companies.filter((company) => company._id !== companyId);
        dispatch(setCompanies(updatedCompanies));
      } catch (error) {
        toast.error(t("companies.deleteError"));
      }
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-4 sm:p-6">
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 shadow-xl rounded-2xl p-6 border border-gray-200">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6">
          {t("companies.recentlyRegistered")}
        </h2>
        {filteredCompanies.length > 0 ? (
          <div className="space-y-4">
            {filteredCompanies.map((company) => (
              <div
                key={company.id || company.name}
                className="flex flex-col sm:flex-row items-center sm:justify-between bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition duration-300 transform hover:scale-105"
              >
                {/* Company Logo */}
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  <Avatar className="h-12 w-12 sm:h-16 sm:w-16 shadow-md hover:scale-110 transition-transform duration-300">
                    <AvatarImage
                      src={company?.logo || "/default-logo.png"}
                      alt={company?.name || "Company Logo"}
                    />
                  </Avatar>
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold text-gray-800">
                      {company?.name || "N/A"}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {company?.createdAt
                        ? new Date(company.createdAt).toLocaleDateString()
                        : "N/A"}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-2 sm:gap-4 mt-4 sm:mt-0">
                  {/* Edit Button */}
                  <button
                    onClick={() => navigate(`/admin/companies/${company._id}`)}
                    className="flex items-center gap-2 bg-blue-100 text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-200 transition"
                    aria-label={t("companies.edit")}
                  >
                    <Edit2 className="w-5 h-5" />
                    <span>{t("companies.edit")}</span>
                  </button>

                  {/* View Attendance Button */}
                  <button
                    onClick={() => navigate(`/admin/companies/${company._id}/attendance`)}
                    className="flex items-center gap-2 bg-green-100 text-green-600 px-3 py-2 rounded-lg hover:bg-green-200 transition"
                    aria-label={t("companies.viewAttendance")}
                  >
                    <Eye className="w-5 h-5" />
                    <span>{t("companies.viewAttendance")}</span>
                  </button>

                  {/* Delete Button */}
                  <button
                    onClick={() => deleteCompany(company._id)}
                    className="flex items-center gap-2 bg-red-100 text-red-600 px-3 py-2 rounded-lg hover:bg-red-200 transition"
                    aria-label={t("companies.delete")}
                  >
                    <Trash2 className="w-5 h-5" />
                    <span>{t("companies.delete")}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-6 text-gray-600 text-sm sm:text-lg">
            {t("companies.noCompaniesFound")}
          </div>
        )}
      </div>
    </div>
  );
};

export default CompaniesTable;