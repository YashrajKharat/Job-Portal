import { setAllJobs } from '@/redux/jobSlice';
import { JOB_API_END_POINT } from '@/utils/constant';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

const useGetAllJobs = () => {
    const dispatch = useDispatch();
    const { searchQuery } = useSelector(store => store.job);
    // console.log("🛠 Redux Store - searchedQuery:", searchQuery); // Debugging log
    
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        // console.log("🔍 useEffect triggered - searchedQuery:", searchQuery); // Debugging log
        if (searchQuery === undefined) return;
    
        const fetchAllJobs = async () => {
            try {
                const query = searchQuery ? encodeURIComponent(searchQuery) : "";
                // console.log("📡 API Request URL:", `${JOB_API_END_POINT}/get?keyword=${query}`);
        
                const token = localStorage.getItem("token"); // Retrieve token from storage
        
                const res = await axios.get(`${JOB_API_END_POINT}/get?keyword=${query}`, {
                    withCredentials: true,
                    headers: token ? { Authorization: `Bearer ${token}` } : {}, // Add token if available
                });
        
                if (res.data.success) {
                    dispatch(setAllJobs(res.data.jobs));
                }
            } catch (error) {
                console.error("❌ Error fetching jobs:", error.response?.data?.message || error.message);
                setError(error.response?.data?.message || "Failed to fetch jobs");
            } finally {
                setLoading(false);
            }
        };
        
    
        fetchAllJobs();
    }, [searchQuery]); // ✅ Ensure searchedQuery is in dependency array
    
    

    return { loading, error };
};

export default useGetAllJobs;
