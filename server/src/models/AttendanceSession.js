import mongoose from "mongoose";

const attendanceSessionSchema = new mongoose.Schema(
  {
    institution: { type: mongoose.Schema.Types.ObjectId, ref: "Institution", required: true, index: true },
    subject: { type: mongoose.Schema.Types.ObjectId, ref: "Subject", required: true, index: true },
    faculty: { type: mongoose.Schema.Types.ObjectId, ref: "Faculty", required: true, index: true },
    sessionDate: { type: Date, required: true },
    sessionNumber: { type: Number, required: true, min: 1, max: 20 },
    topic: { type: String, trim: true, maxlength: 200 },
    status: { type: String, enum: ["open", "locked"], default: "open", index: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true, versionKey: false },
);

attendanceSessionSchema.index(
  { institution: 1, subject: 1, sessionDate: 1, sessionNumber: 1 },
  { unique: true },
);

export const AttendanceSession = mongoose.model("AttendanceSession", attendanceSessionSchema);
