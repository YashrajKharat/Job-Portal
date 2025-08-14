import { Company } from "../models/company.model.js";
import getDataUri from "../utils/dataUri.js";
import cloudinary from "../utils/cloudinary.js";

export const registerCompany = async (req, res) => {
    try {
        const { companyName } = req.body;
        if (!companyName) {
            return res.status(400).json({
                message: "Company Name is Required",
                success: false,
            });
        }

        // Check if the company already exists
        let company = await Company.findOne({ name: companyName });
        if (company) {
            return res.status(400).json({
                message: "You Can't Add the Same Company",
                success: false,
            });
        }

        // Create the company
        company = await Company.create({
            name: companyName,
            userId: req.id,  // Use userId to match the schema field name
        });

        return res.status(201).json({
            message: "Company Registered Successfully",
            company,
            success: true,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Server error. Please try again later.",
            success: false,
        });
    }
};

export const getCompany = async (req, res) => {
    try {
        const userId = req.id; // Assuming req.id is being set correctly from your authentication middleware

        // Make sure userId is present
        if (!userId) {
            return res.status(400).json({
                message: "User ID not found",
                success: false,
            });
        }

        // Find companies associated with the user
        const companies = await Company.find({ userId });

        if (!companies || companies.length === 0) {
            return res.status(404).json({
                message: "No Companies Found",
                success: false,
            });
        }

        return res.status(200).json({
            companies,
            success: true,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Server error. Please try again later.",
            success: false,
        });
    }
};


// Get company by ID
export const getCompanyById = async (req, res) => {
    try {
        const companyId = req.params.id;
        const company = await Company.findById(companyId);

        if (!company) {
            return res.status(404).json({
                message: "Company Not Found",
                success: false,
            });
        }

        return res.status(200).json({
            message: "Company Retrieved Successfully",
            company,
            success: true,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Server error. Please try again later.",
            success: false,
        });
    }
};

// Update Company Details
export const updateCompany = async (req, res) => {
    try {
        const { name, description, website, location } = req.body;
        console.log(name,description,website,location);
        
        const file = req.file; // Cloudinary file handling (if any)

        const fileUri = getDataUri(file);
        const cloudResponse = await cloudinary.uploader.upload(fileUri.content);
        const logo = cloudResponse.secure_url;


        // Prepare the update data
        const updateData = { name, description, website, location, logo };



        const company = await Company.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true }
        );

        if (!company) {
            return res.status(404).json({
                message: "Company Not Found",
                success: false,
            });
        }

        return res.status(200).json({
            message: "Company Data Updated Successfully",
            company,
            success: true,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Server error. Please try again later.",
            success: false,
        });
    }
};
// filepath: c:\Users\LG\Desktop\Job Portal\backend\controllers\company.controller.js

export const deleteCompany = async (req, res) => {
    try {
      const { id } = req.params;
  
      // Find and delete the company by ID
      const company = await Company.findByIdAndDelete(id);
  
      if (!company) {
        return res.status(404).json({ message: "Company not found" });
      }
  
      res.status(200).json({ message: "Company deleted successfully" });
    } catch (error) {
      console.error("Error deleting company:", error);
      res.status(500).json({ message: "Server error. Unable to delete company." });
    }
  };