import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import getDataUri from "../utils/dataUri.js";
import cloudinary from "../utils/cloudinary.js";

// Register User
export const register = async (req, res) => {
  try {
    const { fullname, email, phoneNumber, password, role } = req.body;

    if (!fullname || !email || !phoneNumber || !password || !role) {
      return res.status(400).json({ message: "All fields are required.", success: false });
    }
    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({
        message: "User Already Exist With This Email",
        success: false
      })
    }
    const file = req.file;
    const fileUri = getDataUri(file);
    const cloudResponse = await cloudinary.uploader.upload(fileUri.content);

    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({
      fullname,
      email,
      phoneNumber,
      password: hashedPassword,
      role,
      profile:{
        profilePhoto:cloudResponse.secure_url,
      }
    })
    return res.status(200).json({
      message: 'Accout Created Successfully',
      success: true
    });
  }
  catch (error) {
    console.log(error);
  }
};

// Login User
export const login = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
      return res.status(400).json({
        message: "All fields are required.",
        success: false,
      });
    }

    let user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        message: "Incorrect email or password.",
        success: false,
      });
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
      return res.status(400).json({
        message: "Incorrect email or password.",
        success: false,
      });
    }

    if (role !== user.role) {
      return res.status(400).json({
        message: "Invalid role selection.",
        success: false,
      });
    }

    // ✅ Generate JWT Token
    const token = jwt.sign({ userId: user._id }, process.env.SECRET_KEY, { expiresIn: "1d" });

    user = {
      _id: user._id,
      fullname: user.fullname,
      email: user.email,
      phoneNumber: user.phoneNumber,
      role: user.role,
      profile: user.profile,
    };

    // ✅ Send Token in Response JSON
    return res
      .status(200)
      .cookie("token", token, {
        maxAge: 24 * 60 * 60 * 1000, // 1 day
        httpOnly: process.env.NODE_ENV === "production", // Secure cookie in production
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
      })
      .json({
        message: `Welcome Back, ${user.fullname}!`, // ✅ Fixed template string
        user,
        token, // ✅ Send token in response so frontend can store it
        success: true,
      });
  } catch (error) {
    console.error("Login Error:", error);
    return res.status(500).json({
      message: "Server error. Please try again later.",
      success: false,
    });
  }
};

// Logout User
export const logout = async (req, res) => {
  try {
    return res.status(200).clearCookie("token", { httpOnly: true, sameSite: "None", secure: true }).json({
      message: "Logout Successful",
      success: true
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error. Please try again later.", success: false });
  }
};


export const updateProfile = async (req, res) => {
  try {
    const { fullname, email, phoneNumber, bio, skills } = req.body;
    const file = req.file;

    if (!fullname || !email || !phoneNumber || !bio || !skills) {
      return res.status(400).json({ 
        message: "All fields are required.", 
        success: false 
      });
    }

    const skillsArray = skills.split(",");
    const userId = req.id; // Ensure this is set correctly from auth middleware

    let user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        message: "User not found.",
        success: false
      });
    }

    // Updating user data
    user.fullname = fullname;
    user.email = email;
    user.phoneNumber = phoneNumber;
    user.profile.bio = bio;
    user.profile.skills = skillsArray;

    // Handle file upload
    if (file) {
      try {
        const fileUri = getDataUri(file);
        const cloudResponse = await cloudinary.uploader.upload(fileUri.content);

        if (cloudResponse.secure_url) {
          user.profile.resume = cloudResponse.secure_url;
          user.profile.resumeOriginalName = file.originalname; // Fix typo
        }
      } catch (uploadError) {
        console.error("Cloudinary upload error:", uploadError);
        return res.status(500).json({ message: "File upload failed.", success: false });
      }
    }

    await user.save();

    return res.status(200).json({
      message: "Profile updated successfully",
      user,
      success: true
    });

  } catch (error) {
    console.error("Update profile error:", error);
    return res.status(500).json({ message: "Internal server error", success: false });
  }
};