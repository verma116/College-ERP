import mongoose from "mongoose";

const departmentSchema = new mongoose.Schema(
  {
    institution: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Institution",
      required: true,
      index: true,
    },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    code: { type: String, required: true, trim: true, uppercase: true, maxlength: 20 },
    description: { type: String, trim: true, maxlength: 1000 },
    status: { type: String, enum: ["active", "inactive"], default: "active" },
  },
  { timestamps: true, versionKey: false },
);

departmentSchema.index({ institution: 1, code: 1 }, { unique: true });
departmentSchema.index({ institution: 1, name: 1 });

export const Department = mongoose.model("Department", departmentSchema);
