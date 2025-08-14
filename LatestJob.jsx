import React, { useRef, useEffect } from "react";
import LatestJobCards from "./LatestJobCards";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next"; // ✅ Import i18next hook
import { motion, useAnimation } from "framer-motion";

const LatestJobs = () => {
  const { t } = useTranslation(); // ✅ Get translation function
  const { allJobs } = useSelector((store) => store.job);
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
    };
  }, [controls]);

  return (
    <motion.div
      ref={sectionRef}
      className="max-w-7xl mx-auto my-20 px-4"
      initial="hidden"
      animate={controls}
      variants={{
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 1 }}
    >
      {/* Title */}
      <motion.h1
        className="text-4xl font-bold text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={controls}
        variants={{
          hidden: { opacity: 0, y: -20 },
          visible: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 0.8 }}
      >
        <span className="text-[#6A38C2]">{t("latestJobs.top")}</span>{" "}
        {t("latestJobs.openings")}
      </motion.h1>

      {/* Job Cards */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 my-10"
        initial="hidden"
        animate={controls}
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
        {allJobs.length <= 0 ? (
          <motion.span
            className="text-gray-500 text-center col-span-full"
            initial={{ opacity: 0 }}
            animate={controls}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1 },
            }}
            transition={{ duration: 0.5 }}
          >
            {t("latestJobs.noJobs")}
          </motion.span>
        ) : (
          allJobs?.slice(0, 6).map((job) => (
            <motion.div
              key={job._id}
              className="w-full"
              initial="hidden"
              animate={controls}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.5 }}
            >
              <LatestJobCards job={job} />
            </motion.div>
          ))
        )}
      </motion.div>
    </motion.div>
  );
};

export default LatestJobs;