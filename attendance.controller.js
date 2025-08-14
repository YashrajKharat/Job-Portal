import Attendance from "../models/Attendance.model.js";
import User from "../models/user.model.js";


export const checkAttendance = async (req, res) => {
  const { laborerId } = req.params;
  const today = new Date().toISOString().split("T")[0]; // ✅ Get today's date (YYYY-MM-DD)

  try {
    const existingAttendance = await Attendance.findOne({
      laborerId,
      timestamp: { $gte: new Date(today), $lt: new Date(today + "T23:59:59Z") }
    });

    res.json({ alreadyMarked: !!existingAttendance }); // ✅ Return true if attendance exists
  } catch (error) {
    console.error("❌ Error checking attendance:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};



export const getAttendanceByCompany = async (req, res) => {
  const { companyId } = req.params;

  try {
    console.log("🔍 Fetching attendance for companyId:", companyId); // ✅ Debug log

    const attendanceRecords = await Attendance.find({ companyId });

    if (!attendanceRecords.length) {
      console.log("❌ No attendance records found for company:", companyId);
      return res.status(404).json({ message: "No attendance records found." });
    }

    console.log("✅ Attendance Data:", attendanceRecords);
    res.status(200).json({ data: attendanceRecords });
  } catch (error) {
    console.error("❌ Error fetching attendance:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};

// ✅ Controller to fetch attendance records for a specific company
export const getCompanyAttendance = async (req, res) => {
  try {
    const { companyId } = req.params;
    const records = await Attendance.find({ companyId }).sort({ timestamp: -1 });

    if (!records.length) {
      return res.status(404).json({ success: false, message: "No attendance records found" });
    }

    res.status(200).json({ success: true, data: records });
  } catch (error) {
    console.error("❌ Error fetching attendance records:", error);
    res.status(500).json({ success: false, message: "Failed to fetch attendance records" });
  }
};

export const getAllAttendance = async (req, res) => {
  try {
    const records = await Attendance.find().sort({ timestamp: -1 }); // ✅ Get all records, latest first
    res.status(200).json({ success: true, data: records });
  } catch (error) {
    console.error("❌ Error fetching attendance records:", error);
    res.status(500).json({ success: false, message: "Failed to fetch records" });
  }
};

export const markAttendance = async (req, res) => {
  const { companyId, laborerId, timestamp } = req.body;

  if (!companyId || !laborerId || !timestamp) {
    return res.status(400).json({ message: "Invalid data received" });
  }

  try {
    const laborer = await User.findById(laborerId);
    if (!laborer) {
      return res.status(404).json({ message: "Laborer not found" });
    }

    // ✅ Convert timestamp to IST (Asia/Kolkata timezone)
    const checkInTimeUTC = new Date(timestamp);
    const checkInIST = new Date(checkInTimeUTC.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));

    // ✅ Extract the date in IST format (YYYY-MM-DD)
    const todayIST = checkInIST.toISOString().split("T")[0];

    // ✅ Define shift timings in IST
    const shiftStart = new Date(`${todayIST}T09:00:00.000+05:30`); // 9:00 AM IST
    const onTimeCutoff = new Date(`${todayIST}T09:10:00.000+05:30`); // 9:10 AM IST

    console.log("✅ Check-in (IST):", checkInIST.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
    console.log("✅ Shift Start (IST):", shiftStart.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
    console.log("✅ On Time Cutoff (IST):", onTimeCutoff.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));

    let status = "Early";

    if (checkInIST >= shiftStart && checkInIST <= onTimeCutoff) {
      status = "On Time";
    } else if (checkInIST > onTimeCutoff) {
      status = "Absent";
    }

    // ✅ Save attendance record
    const attendanceRecord = new Attendance({
      companyId,
      laborerId,
      laborerName: laborer.fullname,
      timestamp: checkInTimeUTC, // Store in UTC for consistency
      status,
    });

    await attendanceRecord.save();

    res.status(201).json({
      message: `Attendance marked successfully! Status: ${status}`,
      data: attendanceRecord,
    });

  } catch (error) {
    console.error("❌ Error marking attendance:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
