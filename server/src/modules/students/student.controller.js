import { Student } from "../../models/Student.js";
import { Department } from "../../models/Department.js";
import { Program } from "../../models/Program.js";
import { AcademicYear } from "../../models/AcademicYear.js";

const asyncRoute = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

export const studentController = {
  list: asyncRoute(async (req, res) => {
    const { page = "1", limit = "20", search = "", status } = req.query;
    const pageNumber = Math.max(1, Number.parseInt(page, 10) || 1);
    const pageSize = Math.min(100, Math.max(1, Number.parseInt(limit, 10) || 20));
    const filter = { institution: req.params.institutionId };
    if (status && ["active", "graduated", "withdrawn", "suspended"].includes(status)) filter.enrollmentStatus = status;
    if (search.trim()) filter.fullName = { $regex: search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" };

    const [items, total] = await Promise.all([
      Student.find(filter).select("-__v").populate("department", "name code")
        .populate("program", "name code").populate("academicYear", "name code")
        .sort({ fullName: 1 }).skip((pageNumber - 1) * pageSize).limit(pageSize).lean(),
      Student.countDocuments(filter),
    ]);

    res.json({ success: true, data: items, pagination: { page: pageNumber, limit: pageSize, total, pages: Math.ceil(total / pageSize) } });
  }),

  create: asyncRoute(async (req, res) => {
    const institutionId = req.params.institutionId;
    const [department, program, academicYear] = await Promise.all([
      Department.findOne({ _id: req.body.department, institution: institutionId }).select("_id"),
      Program.findOne({ _id: req.body.program, institution: institutionId }).select("_id department"),
      AcademicYear.findOne({ _id: req.body.academicYear, institution: institutionId }).select("_id"),
    ]);
    if (!department || !program || !academicYear || program.department.toString() !== department._id.toString()) {
      return res.status(400).json({ success: false, message: "Department, program and academic year must belong to this institution and match each other." });
    }

    const student = await Student.create({\n      institution: institutionId,\n      admissionNumber: req.body.admissionNumber,\n      fullName: req.body.fullName,\n      email: req.body.email,\n      phone: req.body.phone,\n      dateOfBirth: req.body.dateOfBirth,\n      department: req.body.department,\n      program: req.body.program,\n      academicYear: req.body.academicYear,\n      admissionDate: req.body.admissionDate,\n      enrollmentStatus: req.body.enrollmentStatus,\n    });
    res.status(201).json({ success: true, data: student });
  }),

  get: asyncRoute(async (req, res) => {
    const student = await Student.findOne({ _id: req.params.studentId, institution: req.params.institutionId })
      .populate("department", "name code").populate("program", "name code").populate("academicYear", "name code").lean();
    if (!student) return res.status(404).json({ success: false, message: "Student not found." });
    res.json({ success: true, data: student });
  }),

  update: asyncRoute(async (req, res) => {
    const allowed = ["fullName", "email", "phone", "dateOfBirth", "enrollmentStatus"];
    const update = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
    const student = await Student.findOneAndUpdate(
      { _id: req.params.studentId, institution: req.params.institutionId },
      update,
      { new: true, runValidators: true },
    );
    if (!student) return res.status(404).json({ success: false, message: "Student not found." });
    res.json({ success: true, data: student });
  }),
};
