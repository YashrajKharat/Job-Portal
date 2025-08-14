import express from "express";
import isAuthenticated from "../middleware/isAuthenticated.js";
import { getCompany, getCompanyById, registerCompany, updateCompany, deleteCompany } from "../controllers/company.controller.js";
import { singleUpload } from "../middleware/multer.js";

const router = express.Router();

// Register a company (POST route to create a new company)
router.route("/register").post(isAuthenticated, registerCompany);

// Get all companies for the authenticated user (POST route, since it's a search request)
router.route("/get").get(isAuthenticated, getCompany);

// Get a specific company by its ID (GET route)
router.route("/get/:id").get(isAuthenticated, getCompanyById);

// Update company details (PATCH route, since you're updating data)
router.route("/update/:id").post(isAuthenticated,singleUpload, updateCompany);

router.route("/:id").post(deleteCompany);


export default router;
