import mongoose from "mongoose";

const academicYearSchema = new mongoose.Schema(
  {
    institution: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Institution",
      required: true,
      index: true,
    },
    name: { type: String, required: true, trim: true, maxlength: 40 },
    code: { type: String, required: true, trim: true, uppercase: true, maxlength: 30 },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    status: { type: String, enum: ["planned", "active", "completed"], default: "planned" },
  },
  { timestamps: true, versionKey: false },
);

academicYearSchema.pre("validate", function validateDateRange() {
  if (this.startDate && this.endDate && this.endDate <= this.startDate) {
    this.invalidate("endDate", "Academic year endDate must be after startDate.");
  }
});

academicYearSchema.index({ institution: 1, code: 1 }, { unique: true });
academicYearSchema.index({ institution: 1, startDate: 1, endDate: 1 });

export const AcademicYear = mongoose.model("AcademicYear", academicYearSchema);
