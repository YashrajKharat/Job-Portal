import { setCompanies } from '@/redux/companySlice';
import { COMPANY_API_END_POINT } from '@/utils/constant';
import axios from 'axios';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

const useGetAllCompanies = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        const fetchCompanies = async () => {
            try {
                const res = await axios.get(`${COMPANY_API_END_POINT}/get`, { withCredentials: true });
                console.log("Company API Response:", res.data); // ✅ Debugging

                if (res.data?.success) {
                    dispatch(setCompanies(res.data.companies));
                } else {
                    console.warn("Failed to fetch companies:", res.data.message);
                }
            } catch (error) {
                console.error("Error fetching companies:", error.response?.data || error.message);
            }
        };

        fetchCompanies();
    }, [dispatch]); // ✅ Added `dispatch` dependency

    return null; // ✅ Prevents React warning (since the hook doesn’t return anything)
};

export default useGetAllCompanies;
