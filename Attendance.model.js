import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema({
  companyId: { type: mongoose.Schema.Types.ObjectId, ref: "Company", required: true },
  laborerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  laborerName: { type: String, required: true },
  timestamp: { type: Date, required: true },
  status: { type: String, enum: ["Early","On Time", "Late", "Absent"], default: "On Time" }, // ✅ Add status field
});

export const Attendance = mongoose.model("Attendance", attendanceSchema);
export default Attendance;