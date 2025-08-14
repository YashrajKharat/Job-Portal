import React, { useEffect, useRef } from 'react';
import Navbar from './ui/shared/Navbar';
import Job from './Job';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchQuery } from '@/redux/jobSlice';
import useGetAllJobs from '@/hooks/useGetAllJobs';
import { useTranslation } from 'react-i18next'; // ✅ Import i18next hook
import { motion, useAnimation } from 'framer-motion';

const Browse = () => {
    useGetAllJobs();
    const { allJobs } = useSelector(store => store.job);
    const dispatch = useDispatch();
    const { t } = useTranslation(); // ✅ Get translation function
    const controls = useAnimation();
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    controls.start("visible");
                } else {
                    controls.start("hidden");
                }
            },
            { threshold: 0.5 } // Trigger when 50% of the section is visible
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
            dispatch(setSearchQuery(""));
        };
    }, [controls, dispatch]);

    return (
        <motion.div
            ref={sectionRef}
            className="min-h-screen w-full bg-gradient-to-br from-white via-[#e0f2fe] to-[#90cdf4]"
            initial="hidden"
            animate={controls}
            variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 1 }}
        >
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-10">
                {/* Title */}
                <motion.h1
                    className="font-bold text-2xl md:text-3xl my-10 text-center sm:text-left"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    {t("browse.searchResults")} ({allJobs.length})
                </motion.h1>

                {/* Job Listings */}
                <motion.div
                    className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full"
                    initial="hidden"
                    animate="visible"
                    variants={{
                        hidden: { opacity: 0, scale: 0.9 },
                        visible: {
                            opacity: 1,
                            scale: 1,
                            transition: {
                                staggerChildren: 0.2,
                            },
                        },
                    }}
                >
                    {allJobs.length === 0 ? (
                        <motion.span
                            className="text-gray-700 font-semibold col-span-full text-center"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5 }}
                        >
                            {t("browse.noJobs")}
                        </motion.span>
                    ) : (
                        allJobs.map((job) => (
                            <motion.div
                                key={job._id}
                                className="h-full"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                            >
                                <Job job={job} />
                            </motion.div>
                        ))
                    )}
                </motion.div>
            </div>
        </motion.div>
    );
};

export default Browse;