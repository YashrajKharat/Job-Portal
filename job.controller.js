import { Job } from "../models/job.model.js";

export const postJob = async (req, res) => {
    try {
        const { title, description, requirements, salary, location, jobType, experience, position, companyId } = req.body;
        const userId = req.id;
        if (!title || !description || !requirements || !salary || !location || !jobType || !experience || !position || !companyId) {
            return res.status(400).json({
                message: "Something is missing",
                success: false
            })
        };
        const job = await Job.create({
            title,
            description,
            requirements: requirements.split(","),
            salary: Number(salary),
            location,
            jobType,
            experienceLevel: experience,
            position,
            company: companyId,
            created_by: userId
        });
        return res.status(200).json({
            message: "New Job Created Successfully",
            job,
            success: true
        })
    }
    catch (error) {
        console.log(error);
    }
}

export const getAllJobs = async (req, res) => {
    try {
        const { keyword = "" } = req.query;
        console.log("🔍 Backend received search keyword:", keyword); // Debug log

        let query = {};
        if (keyword.trim()) { // ✅ Only filter when keyword is provided
            query = {
                $or: [
                    { title: { $regex: keyword, $options: "i" } },
                    { description: { $regex: keyword, $options: "i" } }
                ]
            };
        }

        const jobs = await Job.find(query).populate("company").sort({ createdAt: -1 });

        return res.status(200).json({
            jobs,
            success: true
        });
    } catch (error) {
        console.error("❌ Error fetching jobs:", error);
        return res.status(500).json({ message: "Server Error", success: false });
    }
};


export const getJobById = async (req, res) => {
    try {
        const jobId = req.params.id;
        console.log(jobId);
        
        const job = await Job.findById(jobId).populate({
            path: "applications"
        });
        if (!job) {
            return res.status(404).json({
                message: "Jobs Not Found",
                success: false
            })
        };
        return res.status(200).json({
            job,
            success: true
        });
    }
    catch (error) {
        console.log(error);
    }
}

export const getAdminJob = async (req, res) => {
    try {
        const adminId = req.id;
        console.log("Admin ID:", adminId);
        if (!adminId) {
            return res.status(401).json({
                message: "Unauthorized: No Admin ID",
                success: false
            });
        }

        const jobs = await Job.find({ created_by: adminId }).populate({
            path: 'company'
        }).sort({ createdAt: -1 });

        console.log("📊 Jobs found for Admin:", jobs); // Debug: Check if jobs are fetched

        if (!jobs.length) {
            return res.status(404).json({
                message: "Jobs Not Found",
                success: false
            });
        }

        return res.status(200).json({
            jobs,
            success: true
        });
    }
    catch (error) {
        console.error("Error in getAdminJob:", error);
        return res.status(500).json({
            message: "Server Error",
            success: false
        });
    }
};
// filepath: c:\Users\LG\Desktop\Job Portal\backend\controllers\job.controller.js
export const deleteJob = async (req, res) => {
    try {
      const { id } = req.params;
  
      // Find and delete the job by ID
      const job = await Job.findByIdAndDelete(id);
  
      if (!job) {
        return res.status(404).json({ message: "Job not found" });
      }
  
      res.status(200).json({ message: "Job deleted successfully" });
    } catch (error) {
      console.error("Error deleting job:", error);
      res.status(500).json({ message: "Server error. Unable to delete job." });
    }
  };

  