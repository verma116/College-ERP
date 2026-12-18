import mongoose from "mongoose";
import bcrypt from "bcryptjs";

export const USER_ROLES = [
  "super_admin",
  "institution_admin",
  "principal",
  "hod",
  "faculty",
  "student",
  "parent",
  "accountant",
  "librarian",
  "placement_officer",
  "hostel_warden",
  "transport_manager",
];

const userSchema = new mongoose.Schema(
  {
    institution: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Institution",
      default: null,
      index: true,
    },
    fullName: { type: String, required: true, trim: true, maxlength: 120 },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 254,
    },
    password: { type: String, required: true, minlength: 8, select: false },
    roles: {
      type: [{ type: String, enum: USER_ROLES }],
      required: true,
      validate: {
        validator: (roles) => roles.length > 0,
        message: "At least one role is required.",
      },
    },
    status: {
      type: String,
      enum: ["active", "inactive", "suspended"],
      default: "active",
      index: true,
    },
    lastLoginAt: { type: Date, default: null },
    passwordChangedAt: { type: Date, default: Date.now },
  },
  { timestamps: true, versionKey: false },
);

userSchema.index({ email: 1 }, { unique: true });

userSchema.pre("save", async function hashPassword() {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 12);
  this.passwordChangedAt = new Date();
});

userSchema.methods.comparePassword = function comparePassword(candidate) {
  return bcrypt.compare(candidate, this.password);
};

export const User = mongoose.model("User", userSchema);
