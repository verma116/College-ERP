import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    institution: { type: mongoose.Schema.Types.ObjectId, ref: "Institution", required: true, index: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null, index: true },
    admissionNumber: { type: String, required: true, trim: true, uppercase: true, maxlength: 40 },
    fullName: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, trim: true, lowercase: true, maxlength: 254 },
    phone: { type: String, trim: true, maxlength: 25 },
    dateOfBirth: { type: Date },
    department: { type: mongoose.Schema.Types.ObjectId, ref: "Department", required: true },
    program: { type: mongoose.Schema.Types.ObjectId, ref: "Program", required: true },
    academicYear: { type: mongoose.Schema.Types.ObjectId, ref: "AcademicYear", required: true },
    admissionDate: { type: Date, required: true, default: Date.now },
    enrollmentStatus: {
      type: String,
      enum: ["active", "graduated", "withdrawn", "suspended"],
      default: "active",
      index: true,
    },
  },
  { timestamps: true, versionKey: false },
);

studentSchema.index({ institution: 1, admissionNumber: 1 }, { unique: true });
studentSchema.index({ institution: 1, department: 1, program: 1 });
studentSchema.index({ institution: 1, fullName: 1 });

export const Student = mongoose.model("Student", studentSchema);
