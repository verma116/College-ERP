import { Institution } from "../../models/Institution.js";
import { Department } from "../../models/Department.js";
import { AcademicYear } from "../../models/AcademicYear.js";
import { Program } from "../../models/Program.js";

const asyncRoute = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

export const institutionController = {
  create: asyncRoute(async (req, res) => {
    const institution = await Institution.create(req.body);
    res.status(201).json({ success: true, data: institution });
  }),

  list: asyncRoute(async (req, res) => {
    const institutions = await Institution.find().sort({ name: 1 }).lean();
    res.json({ success: true, data: institutions });
  }),

  get: asyncRoute(async (req, res) => {
    const institution = await Institution.findById(req.params.institutionId).lean();
    if (!institution) return res.status(404).json({ success: false, message: "Institution not found." });
    res.json({ success: true, data: institution });
  }),

  update: asyncRoute(async (req, res) => {
    const allowed = ["name", "institutionType", "academicConfiguration", "timezone", "currency", "status"];
    const update = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
    const institution = await Institution.findByIdAndUpdate(req.params.institutionId, update, {
      new: true, runValidators: true,
    });
    if (!institution) return res.status(404).json({ success: false, message: "Institution not found." });
    res.json({ success: true, data: institution });
  }),

  listDepartments: asyncRoute(async (req, res) => {
    const data = await Department.find({ institution: req.params.institutionId }).sort({ name: 1 }).lean();
    res.json({ success: true, data });
  }),

  createDepartment: asyncRoute(async (req, res) => {
    const department = await Department.create({ ...req.body, institution: req.params.institutionId });
    res.status(201).json({ success: true, data: department });
  }),

  listAcademicYears: asyncRoute(async (req, res) => {
    const data = await AcademicYear.find({ institution: req.params.institutionId }).sort({ startDate: -1 }).lean();
    res.json({ success: true, data });
  }),

  createAcademicYear: asyncRoute(async (req, res) => {
    const academicYear = await AcademicYear.create({ ...req.body, institution: req.params.institutionId });
    res.status(201).json({ success: true, data: academicYear });
  }),

  listPrograms: asyncRoute(async (req, res) => {
    const data = await Program.find({ institution: req.params.institutionId })
      .populate("department", "name code").sort({ name: 1 }).lean();
    res.json({ success: true, data });
  }),

  createProgram: asyncRoute(async (req, res) => {
    const department = await Department.findOne({
      _id: req.body.department,
      institution: req.params.institutionId,
    }).select("_id");
    if (!department) {
      return res.status(400).json({ success: false, message: "Department does not belong to this institution." });
    }
    const program = await Program.create({ ...req.body, institution: req.params.institutionId });
    res.status(201).json({ success: true, data: program });
  }),
};
