import mongoose from "mongoose";

const facultySchema = new mongoose.Schema(
  {
    institution: { type: mongoose.Schema.Types.ObjectId, ref: "Institution", required: true, index: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null, index: true },
    employeeId: { type: String, required: true, trim: true, uppercase: true, maxlength: 40 },
    fullName: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
    phone: { type: String, trim: true, maxlength: 25 },
    department: { type: mongoose.Schema.Types.ObjectId, ref: "Department", required: true, index: true },
    designation: { type: String, required: true, trim: true, maxlength: 100 },
    employmentType: {
      type: String,
      enum: ["permanent", "contract", "visiting", "adjunct", "temporary"],
      default: "permanent",
    },
    joiningDate: { type: Date, required: true },
    status: { type: String, enum: ["active", "inactive", "on_leave", "resigned"], default: "active", index: true },
    qualifications: [{ type: String, trim: true, maxlength: 120 }],
    specialization: { type: String, trim: true, maxlength: 160 },
  },
  { timestamps: true, versionKey: false },
);

facultySchema.index({ institution: 1, employeeId: 1 }, { unique: true });
facultySchema.index({ institution: 1, email: 1 }, { unique: true });
facultySchema.index({ institution: 1, department: 1, status: 1 });

export const Faculty = mongoose.model("Faculty", facultySchema);
