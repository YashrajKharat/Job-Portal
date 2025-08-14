import express from "express";
import { checkAttendance, getAllAttendance, getAttendanceByCompany, getCompanyAttendance, markAttendance } from "../controllers/attendance.controller.js";
import { getCompanyById,} from "../controllers/company.controller.js";
import isAuthenticated from "../middleware/isAuthenticated.js";



const router = express.Router();

// Route to mark attendance
router.post("/markattendance", markAttendance);
router.get("/records", getAllAttendance);
router.route("/get/:id").get(isAuthenticated, getCompanyById);
router.get("/company/:companyId", getAttendanceByCompany);
router.get("/check/:laborerId", checkAttendance);




export default router;
