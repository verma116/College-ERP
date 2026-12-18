import mongoose from "mongoose";

const institutionSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 160 },
    code: { type: String, required: true, trim: true, uppercase: true, maxlength: 30 },
    slug: { type: String, required: true, trim: true, lowercase: true, maxlength: 80 },
    institutionType: {
      type: String,
      enum: ["autonomous", "affiliated", "deemed", "private", "public", "other"],
      default: "other",
      required: true,
    },
    academicConfiguration: {
      model: { type: String, trim: true, default: "semester" },
      gradingScaleName: { type: String, trim: true, default: "institution-defined" },
      regulationLabel: { type: String, trim: true, default: "institution-defined" },
    },
    timezone: { type: String, default: "Asia/Kolkata", trim: true },
    currency: { type: String, default: "INR", uppercase: true, minlength: 3, maxlength: 3 },
    status: { type: String, enum: ["active", "inactive"], default: "active" },
  },
  { timestamps: true, versionKey: false },
);

institutionSchema.index({ code: 1 }, { unique: true });
institutionSchema.index({ slug: 1 }, { unique: true });

export const Institution = mongoose.model("Institution", institutionSchema);
