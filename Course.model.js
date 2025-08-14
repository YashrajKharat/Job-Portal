import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: String, required: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // Reference to User
    createdAt: { type: Date, default: Date.now }
});

const Course = mongoose.model("Course", courseSchema);
export default Course;
