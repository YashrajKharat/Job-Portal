import React, { useState, useEffect, useRef } from "react";
import { Briefcase, Star, Search } from "lucide-react";
import { Button } from "./ui/Button";
import { motion, useAnimation } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
    const { t } = useTranslation();
    const [query, setQuery] = useState("");
    const controls = useAnimation();
    const sectionRef = useRef(null);
    const navigate = useNavigate();

    const searchJobHandler = () => {
        if (!query.trim()) return;
        console.log("Searching for:", query);
    };

    const browseHandler = () => {
        console.log("Browsing jobs...");
        navigate("/browse");
    };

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
        <div
            ref={sectionRef}
            className="flex flex-col md:flex-row items-center justify-center min-h-screen px-6 md:px-12 lg:px-20 bg-gradient-to-br from-white via-[#e0f2fe] to-[#90cdf4]"
        >
            <motion.div
                className="flex-1 flex flex-col items-center justify-center text-center md:text-left space-y-6"
                initial="hidden"
                animate={controls}
                variants={{
                    hidden: { opacity: 0, y: 50 },
                    visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 1 }}
            >
                {/* Tagline */}
                <span className="px-5 py-2 rounded-full bg-gray-100 text-[#F83002] font-semibold text-sm md:text-base flex items-center justify-center gap-2 shadow-sm">
                    <Star className="h-4 w-4 text-yellow-500" /> {t("hero.no1JobSite")}
                </span>

                {/* Title */}
                <h1 className="text-3xl md:text-5xl font-extrabold leading-tight text-gray-900">
                    {t("hero.title1")} <br />
                    {t("hero.title2")}{" "}
                    <span className="text-[#6A38C2]">{t("hero.titleHighlight")}</span>
                </h1>

                {/* Subtitle */}
                <p className="text-gray-700 text-sm md:text-base max-w-xl">
                    {t("hero.subtitle")}
                </p>

                {/* Search Bar */}
                <div className="flex max-w-lg w-full shadow-lg border border-gray-200 pl-3 rounded-full items-center gap-3 bg-white overflow-hidden">
                    <Briefcase className="h-6 w-6 text-gray-500 ml-2" />
                    <input
                        type="text"
                        placeholder={t("hero.searchPlaceholder")}
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        className="outline-none border-none w-full p-3 text-sm md:text-base bg-transparent"
                        onKeyDown={(e) => e.key === "Enter" && searchJobHandler()}
                    />
                    <Button
                        className="rounded-r-full px-5 py-3 bg-gradient-to-r from-[#6A38C2] to-[#5A2EB8] text-white"
                        onClick={searchJobHandler}
                    >
                        <Search className="h-5 w-5" />
                    </Button>
                </div>

                {/* Browse Button */}
                <Button
                    className="mt-4 px-6 py-3 rounded-full bg-blue-600 text-white max-w-fit hover:bg-blue-700 transition-all mx-auto"
                    onClick={browseHandler}
                >
                    {t("hero.browseButton")}
                </Button>
            </motion.div>

            {/* Right Section: Image */}
            <motion.div
                className="flex-1 flex justify-center items-center mt-10 md:mt-0"
                initial="hidden"
                animate={controls}
                variants={{
                    hidden: { opacity: 0, x: 50 },
                    visible: { opacity: 1, x: 0 },
                }}
                transition={{ duration: 1 }}
            >
                <motion.img
                    src="https://credcv.com/wp-content/uploads/2021/08/Why-you-should-create-a-job-portal-for-your-organizations-website_033e017b0_3963.jpg"
                    alt="Job Portal"
                    className="max-w-lg w-full h-[300px] rounded-[20px] shadow-lg"
                    animate={{
                        y: [0, -10, 0], // Bouncing effect
                    }}
                    transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        repeatType: "loop",
                    }}
                />
            </motion.div>
        </div>
    );
};

export default HeroSection;