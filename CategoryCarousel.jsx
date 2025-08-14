import React, { useRef, useEffect } from "react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./ui/carousel";
import { Button } from "./ui/button";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSearchQuery } from "@/redux/jobSlice";
import { Briefcase, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, useAnimation } from "framer-motion";
import { useTranslation } from "react-i18next";

const CategoryCarousel = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const controls = useAnimation();
  const sectionRef = useRef(null);

  const categories = [
    { key: "frontend", label: t("categories.frontend") },
    { key: "backend", label: t("categories.backend") },
    { key: "graphic", label: t("categories.graphic") },
    { key: "datascience", label: t("categories.datascience") },
    { key: "fullstack", label: t("categories.fullstack") },
    { key: "uiux", label: t("categories.uiux") },
    { key: "project", label: t("categories.project") },
  ];

  const searchJobHandler = (query) => {
    dispatch(setSearchQuery(query));
    console.log("🔍 Searching for:", query);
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
    <motion.div
      ref={sectionRef}
      className="flex flex-col items-center justify-center my-10 px-4"
      initial="hidden"
      animate={controls}
      variants={{
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 1 }}
    >
      {/* Title */}
      <motion.h2
        className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {t("categories.explore")}
      </motion.h2>

      {/* Carousel */}
      <Carousel className="w-full max-w-md p-4 rounded-xl shadow-lg">
        <CarouselContent className="space-x-4">
          {categories.map((cat, index) => (
            <CarouselItem key={index} className="w-full flex justify-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Button
                  onClick={() => searchJobHandler(cat.label)}
                  className="w-full py-3 flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-gray-800 to-gray-900 text-white hover:from-blue-600 hover:to-blue-700 hover:shadow-lg transition-all duration-300"
                >
                  <Briefcase className="w-5 h-5" /> {cat.label}
                </Button>
              </motion.div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Previous Button */}
        <CarouselPrevious className="bg-gray-800 text-white hover:bg-gray-700 p-2 rounded-full shadow-md">
          <ChevronLeft className="w-5 h-5" />
        </CarouselPrevious>

        {/* Next Button */}
        <CarouselNext className="bg-gray-800 text-white hover:bg-gray-700 p-2 rounded-full shadow-md">
          <ChevronRight className="w-5 h-5" />
        </CarouselNext>
      </Carousel>
    </motion.div>
  );
};

export default CategoryCarousel;