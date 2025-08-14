import React, { useEffect } from 'react';
import Navbar from '../ui/shared/Navbar';
import ApplicantsTable from './ApplicantsTable';
import axios from 'axios';
import { APPLICATION_API_END_POINT } from '@/utils/constant';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setAllApplicants } from '@/redux/applicationSlice';

const Applicants = () => {
  const params = useParams();
  const dispatch = useDispatch();
  const { applicants } = useSelector((store) => store.application);

  useEffect(() => {
    const fetchAllApplicants = async () => {
      try {
        const res = await axios.get(
          `${APPLICATION_API_END_POINT}/${params.id}/applicants`,
          { withCredentials: true }
        );
        console.log('Fetched Applicants:', res.data);

        // Dispatch the fetched applicants to the Redux store
        dispatch(setAllApplicants(res.data.job));
      } catch (error) {
        console.error('Error fetching applicants:', error);
      }
    };

    fetchAllApplicants();
  }, [params.id, dispatch]);

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-50 to-purple-50">
      <Navbar />
      <div className="max-w-7xl mx-auto p-6">
        <h1 className="font-bold text-2xl text-gray-800 mb-6">
          {`Applicants (${applicants?.applications?.length || 0})`}
        </h1>
        <ApplicantsTable />
      </div>
    </div>
  );
};

export default Applicants;