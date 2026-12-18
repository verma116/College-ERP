import mongoose from "mongoose";

const attendanceRecordSchema = new mongoose.Schema(
  {
    institution: { type: mongoose.Schema.Types.ObjectId, ref: "Institution", required: true, index: true },
    session: { type: mongoose.Schema.Types.ObjectId, ref: "AttendanceSession", required: true, index: true },
    student: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true, index: true },
    status: { type: String, enum: ["present", "absent", "late", "excused"], required: true },
    remarks: { type: String, trim: true, maxlength: 300 },
    markedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    markedAt: { type: Date, required: true, default: Date.now },
  },
  { timestamps: true, versionKey: false },
);

attendanceRecordSchema.index({ institution: 1, session: 1, student: 1 }, { unique: true });
attendanceRecordSchema.index({ institution: 1, student: 1, status: 1 });

export const AttendanceRecord = mongoose.model("AttendanceRecord", attendanceRecordSchema);
