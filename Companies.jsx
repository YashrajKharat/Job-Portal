import React, { useEffect, useState } from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import CompaniesTable from "./CompaniesTable";
import { useNavigate } from "react-router-dom";
import useGetAllCompanies from "@/hooks/useGetAllCompanies";
import { useDispatch } from "react-redux";
import { setSearchCompanyByText } from "@/redux/companySlice";
import { Search } from "lucide-react"; // Search icon
import Navbar from "../ui/shared/Navbar";

const Companies = () => {
  useGetAllCompanies(); // Fetch companies and update Redux state
  const [input, setInput] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setSearchCompanyByText(input));
  }, [input, dispatch]);

  return (
    <div className="bg-gradient-to-r from-[#F0F9FF] to-[#E0F2FE] min-h-screen">
      <Navbar />
      <div className="max-w-6xl mx-auto my-6 px-4">
        {/* Search and Button Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between my-4 gap-4">
          {/* Search Input */}
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
            <Input
              className="w-full pl-10 pr-4 py-2 border rounded-md shadow-sm focus:ring focus:ring-blue-300"
              placeholder="Filter by Name"
              aria-label="Search Companies"
              onChange={(e) => {
                setInput(e.target.value);
                dispatch(setSearchCompanyByText(e.target.value)); // Dispatch immediately
              }}
              value={input}
            />
          </div>

          {/* New Company Button */}
          <Button
            onClick={() => navigate("/admin/companies/create")}
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-md focus:ring focus:ring-blue-300"
          >
            + New Company
          </Button>
        </div>

        {/* Companies Table */}
        <div className="bg-white shadow-lg rounded-lg border border-gray-200">
          <CompaniesTable />
        </div>
      </div>
    </div>
  );
};

export default Companies;