import Course from "../models/course.model.js";

export const createCourse = async (req, res) => {
    try {
        const { title, description, price } = req.body;

        if (!req.user || !req.user.id) {
            return res.status(401).json({ success: false, message: "Unauthorized: No user ID found" });
        }

        const userId = req.user.id; // Get user ID from authentication middleware

        const course = new Course({
            title,
            description,
            price,
            createdBy: userId // Assign user ID to createdBy
        });

        await course.save();
        res.status(201).json({ success: true, course });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

export const getCourses = async (req, res) => {
    try {
        const courses = await Course.find().populate("createdBy", "_id fullname email"); // Include user info
        res.status(200).json({ success: true, courses });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const updateCourse = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, price } = req.body;

        const course = await Course.findById(id);
        if (!course) {
            return res.status(404).json({ success: false, message: "Course not found" });
        }

        if (course.createdBy.toString() !== req.user.id) {
            return res.status(403).json({ success: false, message: "Unauthorized: You can only update your own courses" });
        }

        course.title = title || course.title;
        course.description = description || course.description;
        course.price = price || course.price;

        await course.save();
        res.status(200).json({ success: true, course });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const deleteCourse = async (req, res) => {
    try {
        const { id } = req.params;
        const course = await Course.findById(id);
        if (!course) {
            return res.status(404).json({ success: false, message: "Course not found" });
        }

        if (course.createdBy.toString() !== req.user.id) {
            return res.status(403).json({ success: false, message: "Unauthorized: You can only delete your own courses" });
        }

        await course.deleteOne();
        res.status(200).json({ success: true, message: "Course deleted successfully" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};