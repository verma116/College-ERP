import mongoose from "mongoose";

const subjectSchema = new mongoose.Schema(
  {
    institution: { type: mongoose.Schema.Types.ObjectId, ref: "Institution", required: true, index: true },
    department: { type: mongoose.Schema.Types.ObjectId, ref: "Department", required: true, index: true },
    program: { type: mongoose.Schema.Types.ObjectId, ref: "Program", required: true, index: true },
    academicYear: { type: mongoose.Schema.Types.ObjectId, ref: "AcademicYear", required: true, index: true },
    academicTerm: { type: mongoose.Schema.Types.ObjectId, ref: "AcademicTerm", required: true },
    code: { type: String, required: true, trim: true, uppercase: true, maxlength: 30 },
    name: { type: String, required: true, trim: true, maxlength: 160 },
    credits: { type: Number, required: true, min: 0, max: 30 },
    subjectType: { type: String, enum: ["core", "elective", "laboratory", "project", "seminar", "other"], default: "core" },
    curriculumVersion: { type: String, required: true, trim: true, maxlength: 80 },
    weeklyLectureHours: { type: Number, min: 0, max: 20, default: 0 },
    weeklyTutorialHours: { type: Number, min: 0, max: 20, default: 0 },
    weeklyPracticalHours: { type: Number, min: 0, max: 30, default: 0 },
    status: { type: String, enum: ["active", "inactive"], default: "active" },
  },
  { timestamps: true, versionKey: false },
);

subjectSchema.index(
  { institution: 1, program: 1, academicYear: 1, curriculumVersion: 1, code: 1 },
  { unique: true },
);
subjectSchema.index({ institution: 1, academicTerm: 1, status: 1 });

export const Subject = mongoose.model("Subject", subjectSchema);
