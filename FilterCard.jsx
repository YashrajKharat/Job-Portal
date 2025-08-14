import React, { useEffect, useState } from 'react';
import { Label } from "@radix-ui/react-label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { useDispatch } from 'react-redux';
import { setSearchQuery } from '@/redux/jobSlice';
import { useTranslation } from "react-i18next"; // ✅ Import i18next hook

const FilterCard = () => {
  const { t } = useTranslation(); // ✅ Get translation function
  const [selectedValue, setSelectedValue] = useState('');
  const dispatch = useDispatch();

  const filterData = [
    {
      filterType: t("filters.location"),
      array: ["Delhi", "Mumbai", "Bangalore", "Pune"],
    },
    {
      filterType: t("filters.industry"),
      array: [
        t("filters.frontend"),
        t("filters.backend"),
        t("filters.dataAnalyst"),
        t("filters.fullstack"),
      ],
    },
    {
      filterType: t("filters.salary"),
      array: ["0-40k", "50-1L", "1L to 5L"],
    },
  ];

  const changeHandler = (value) => {
    setSelectedValue(value);
  };

  useEffect(() => {
    dispatch(setSearchQuery(selectedValue));
  }, [selectedValue, dispatch]);

  return (
    <div className="p-6 rounded-2xl shadow-lg border w-64 bg-gradient-to-br from-[#E0F2FE] to-[#F0F9FF]">
      <h1 className='font-bold text-xl text-[#2563EB]'>{t("filters.filterJobs")}</h1>
      <hr className="mt-3 border-[#60A5FA]" />
      <RadioGroup value={selectedValue} onValueChange={changeHandler} className="mt-3 space-y-3">
        {filterData.map((data, index) => (
          <div key={index}>
            <h1 className='font-semibold text-lg text-gray-700'>{data.filterType}</h1>
            {data.array.map((item, idx) => {
              const itemId = `id${index}-${idx}`;
              return (
                <div className='flex items-center space-x-2 my-2' key={itemId}>
                  <RadioGroupItem value={item} id={itemId} className="text-[#2563EB] border-[#60A5FA] focus:ring-[#2563EB]"/>
                  <Label htmlFor={itemId} className="text-gray-800 cursor-pointer hover:text-[#2563EB] transition-all">{item}</Label>
                </div>
              );
            })}
          </div>
        ))}
      </RadioGroup>
    </div>
  );
};

export default FilterCard;
