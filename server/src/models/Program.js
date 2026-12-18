import mongoose from "mongoose";

const programSchema = new mongoose.Schema(
  {
    institution: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Institution",
      required: true,
      index: true,
    },
    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
      required: true,
    },
    name: { type: String, required: true, trim: true, maxlength: 160 },
    code: { type: String, required: true, trim: true, uppercase: true, maxlength: 30 },
    awardName: { type: String, required: true, trim: true, maxlength: 100 },
    durationSemesters: { type: Number, required: true, min: 1, max: 20 },
    deliveryMode: {
      type: String,
      enum: ["full-time", "part-time", "online", "hybrid", "other"],
      default: "full-time",
    },
    curriculumLabel: { type: String, trim: true, maxlength: 80 },
    status: { type: String, enum: ["active", "inactive"], default: "active" },
  },
  { timestamps: true, versionKey: false },
);

programSchema.index({ institution: 1, code: 1 }, { unique: true });
programSchema.index({ institution: 1, department: 1, name: 1 });

export const Program = mongoose.model("Program", programSchema);
