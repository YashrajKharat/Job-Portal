import React, { useEffect, useState, useRef } from "react";
import { useSelector } from "react-redux";
import Navbar from "./ui/shared/Navbar";
import FilterCard from "./FilterCard";
import Job from "./Job";
import { motion, useAnimation } from "framer-motion";
import { Button } from "./ui/button";

const Jobs = () => {
    const { allJobs, searchQuery, filters = {} } = useSelector((store) => store.job);
    const [filteredJobs, setFilteredJobs] = useState(allJobs);
    const [showFilters, setShowFilters] = useState(false);
    const controls = useAnimation();
    const sectionRef = useRef(null);

    useEffect(() => {
        let updatedJobs = allJobs;

        if (searchQuery) {
            updatedJobs = updatedJobs.filter(
                (job) =>
                    job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    job.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    job.location.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        if (filters.location) {
            updatedJobs = updatedJobs.filter((job) => job.location === filters.location);
        }

        if (filters.industry) {
            updatedJobs = updatedJobs.filter((job) => job.industry === filters.industry);
        }

        if (filters.salary) {
            updatedJobs = updatedJobs.filter((job) => job.salaryRange === filters.salary);
        }

        setFilteredJobs(updatedJobs);
    }, [allJobs, searchQuery, filters]);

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
        };
    }, [controls]);

    return (
        <motion.div
            ref={sectionRef}
            className="min-h-screen bg-gradient-to-br from-white via-[#e0f2fe] to-[#90cdf4]"
            initial="hidden"
            animate={controls}
            variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 1 }}
        >
            <Navbar />
            <div className="max-w-7xl mx-auto mt-5 px-3">
                <div className="flex flex-col md:flex-row gap-5">
                    {/* Toggle Button for Filters on Mobile */}
                    <Button className="md:hidden bg-blue-500 text-white" onClick={() => setShowFilters(!showFilters)}>
                        {showFilters ? "Hide Filters" : "Show Filters"}
                    </Button>

                    {/* Sidebar FilterCard (Hidden on Mobile, Toggled via Button) */}
                    <div className={`${showFilters ? "block" : "hidden"} md:block w-full md:w-1/4`}>
                        <FilterCard />
                    </div>

                    {/* Job Listings */}
                    <div className="flex-1 overflow-auto max-h-[80vh] pb-3">
                        {filteredJobs.length === 0 ? (
                            <motion.span
                                className="text-gray-700 font-semibold"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.5 }}
                            >
                                No jobs found...
                            </motion.span>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 items-start">
                                {filteredJobs.map((job) => (
                                    <motion.div
                                        initial={{ opacity: 0, x: 100 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -100 }}
                                        transition={{ duration: 0.3 }}
                                        key={job._id}
                                        className="h-full"
                                    >
                                        <div className="h-full flex flex-col justify-between">
                                            <Job job={job} />
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default Jobs;