import { AcademicYear } from "../../models/AcademicYear.js";
import { AcademicTerm } from "../../models/AcademicTerm.js";
import { Department } from "../../models/Department.js";
import { Program } from "../../models/Program.js";
import { Subject } from "../../models/Subject.js";

const asyncRoute = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

export const academicsController = {
  listTerms: asyncRoute(async (req, res) => {
    const terms = await AcademicTerm.find({ institution: req.params.institutionId })
      .populate("academicYear", "name code").sort({ academicYear: 1, sequence: 1 }).lean();
    res.json({ success: true, data: terms });
  }),

  createTerm: asyncRoute(async (req, res) => {
    const academicYear = await AcademicYear.findOne({
      _id: req.body.academicYear,
      institution: req.params.institutionId,
    }).select("_id startDate endDate");
    if (!academicYear) {
      return res.status(400).json({ success: false, message: "Academic year does not belong to this institution." });
    }
    const startDate = new Date(req.body.startDate);
    const endDate = new Date(req.body.endDate);
    if (startDate < academicYear.startDate || endDate > academicYear.endDate || endDate <= startDate) {
      return res.status(400).json({ success: false, message: "Term dates must be valid and fall within the academic year." });
    }
    const term = await AcademicTerm.create({
      institution: req.params.institutionId,
      academicYear: academicYear._id,
      name: req.body.name,
      sequence: req.body.sequence,
      startDate,
      endDate,
      status: req.body.status,
    });
    res.status(201).json({ success: true, data: term });
  }),

  listSubjects: asyncRoute(async (req, res) => {
    const filter = { institution: req.params.institutionId };
    if (typeof req.query.program === "string" && req.query.program) filter.program = req.query.program;
    if (typeof req.query.academicYear === "string" && req.query.academicYear) filter.academicYear = req.query.academicYear;
    if (typeof req.query.term === "string" && req.query.term) filter.academicTerm = req.query.term;
    if (typeof req.query.status === "string" && ["active", "inactive"].includes(req.query.status)) filter.status = req.query.status;
    const subjects = await Subject.find(filter).populate("department", "name code")
      .populate("program", "name code").populate("academicYear", "name code")
      .populate("academicTerm", "name sequence").sort({ code: 1 }).lean();
    res.json({ success: true, data: subjects });
  }),

  createSubject: asyncRoute(async (req, res) => {
    const institutionId = req.params.institutionId;
    const [department, program, academicYear, term] = await Promise.all([
      Department.findOne({ _id: req.body.department, institution: institutionId }).select("_id"),
      Program.findOne({ _id: req.body.program, institution: institutionId }).select("_id department"),
      AcademicYear.findOne({ _id: req.body.academicYear, institution: institutionId }).select("_id"),
      AcademicTerm.findOne({ _id: req.body.academicTerm, institution: institutionId }).select("_id academicYear"),
    ]);
    if (!department || !program || !academicYear || !term ||
      program.department.toString() !== department._id.toString() ||
      term.academicYear.toString() !== academicYear._id.toString()) {
      return res.status(400).json({ success: false, message: "Department, program, academic year and term must be valid and belong to the same institution and academic structure." });
    }

    const subject = await Subject.create({
      institution: institutionId,
      department: department._id,
      program: program._id,
      academicYear: academicYear._id,
      academicTerm: term._id,
      code: req.body.code,
      name: req.body.name,
      credits: req.body.credits,
      subjectType: req.body.subjectType,
      curriculumVersion: req.body.curriculumVersion,
      weeklyLectureHours: req.body.weeklyLectureHours,
      weeklyTutorialHours: req.body.weeklyTutorialHours,
      weeklyPracticalHours: req.body.weeklyPracticalHours,
      status: req.body.status,
    });
    res.status(201).json({ success: true, data: subject });
  }),
};
