import mongoose from "mongoose";

const academicTermSchema = new mongoose.Schema(
  {
    institution: { type: mongoose.Schema.Types.ObjectId, ref: "Institution", required: true, index: true },
    academicYear: { type: mongoose.Schema.Types.ObjectId, ref: "AcademicYear", required: true, index: true },
    name: { type: String, required: true, trim: true, maxlength: 80 },
    sequence: { type: Number, required: true, min: 1, max: 20 },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    status: { type: String, enum: ["planned", "active", "completed"], default: "planned" },
  },
  { timestamps: true, versionKey: false },
);

academicTermSchema.pre("validate", function validateDateRange() {
  if (this.startDate && this.endDate && this.endDate <= this.startDate) {
    this.invalidate("endDate", "Term endDate must be after startDate.");
  }
});

academicTermSchema.index({ institution: 1, academicYear: 1, sequence: 1 }, { unique: true });
academicTermSchema.index({ institution: 1, academicYear: 1, name: 1 }, { unique: true });

export const AcademicTerm = mongoose.model("AcademicTerm", academicTermSchema);
