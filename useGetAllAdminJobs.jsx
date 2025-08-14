import { setAllAdminJobs } from '@/redux/jobSlice';
import { JOB_API_END_POINT } from '@/utils/constant';
import axios from 'axios';
import { useEffect, useCallback } from 'react';
import { useDispatch } from 'react-redux';

const useGetAllAdminJobs = () => {
    const dispatch = useDispatch();

    const fetchAllAdminJobs = useCallback(async () => {
        try {
            const res = await axios.get(`${JOB_API_END_POINT}/getadminjobs`, { withCredentials: true });

            console.log("✅ API Response:", res.data); // Debugging

            if (res.data.success && res.data.jobs.length > 0) {
                dispatch(setAllAdminJobs(res.data.jobs)); // ✅ Set jobs in Redux
            } else {
                console.warn("⚠️ No jobs found! Clearing Redux state.");
                dispatch(setAllAdminJobs([])); // ✅ Clear Redux if no jobs exist
            }
        } catch (error) {
            console.error("❌ Error fetching admin jobs:", error);
            dispatch(setAllAdminJobs([])); // ✅ Ensure Redux is cleared on error
        }
    }, [dispatch]);

    useEffect(() => {
        fetchAllAdminJobs();
    }, [fetchAllAdminJobs]);

    return fetchAllAdminJobs; // ✅ Returning correctly
};

export default useGetAllAdminJobs;
