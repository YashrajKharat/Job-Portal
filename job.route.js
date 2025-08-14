import express from "express";
import isAuthenticated from "../middleware/isAuthenticated.js";
import { deleteJob, getAdminJob, getAllJobs, getJobById, postJob } from "../controllers/job.controller.js";

const router = express.Router();
router.route("/post").post(isAuthenticated, postJob);
router.route("/get").get(isAuthenticated, getAllJobs);
router.route("/getadminjobs").get(isAuthenticated, getAdminJob);
router.route("/get/:id").post(isAuthenticated, getJobById); 
router.route("/:id").post(deleteJob);

export default router;
