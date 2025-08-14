import express from "express";
import { createCourse, getCourses, updateCourse, deleteCourse } from "../controllers/course.controller.js";
import isAuthenticated from "../middleware/isAuthenticated.js";

const router = express.Router();

router.post("/createCourse", isAuthenticated, createCourse);
router.get("/getCourses", getCourses); // ✅ This is the correct GET route
router.put("/updateCourse/:id", isAuthenticated, updateCourse);
router.delete("/deleteCourse/:id", isAuthenticated, deleteCourse);

export default router;
