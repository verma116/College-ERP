import { Faculty } from "../../models/Faculty.js";
import { Department } from "../../models/Department.js";

const asyncRoute = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

const allowedStatuses = ["active", "inactive", "on_leave", "resigned"];
const allowedEmploymentTypes = ["permanent", "contract", "visiting", "adjunct", "temporary"];

export const facultyController = {
  list: asyncRoute(async (req, res) => {
    const pageNumber = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
    const pageSize = Math.min(100, Math.max(1, Number.parseInt(req.query.limit, 10) || 20));
    const filter = { institution: req.params.institutionId };
    if (typeof req.query.status === "string" && allowedStatuses.includes(req.query.status)) {
      filter.status = req.query.status;
    }
    if (typeof req.query.department === "string" && req.query.department) {
      filter.department = req.query.department;
    }
    const search = typeof req.query.search === "string" ? req.query.search.trim() : "";
    if (search) {
      const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.$or = [
        { fullName: { $regex: escaped, $options: "i" } },
        { employeeId: { $regex: escaped, $options: "i" } },
        { email: { $regex: escaped, $options: "i" } },
      ];
    }

    const [items, total] = await Promise.all([
      Faculty.find(filter).select("-__v").populate("department", "name code")
        .sort({ fullName: 1 }).skip((pageNumber - 1) * pageSize).limit(pageSize).lean(),
      Faculty.countDocuments(filter),
    ]);
    res.json({
      success: true,
      data: items,
      pagination: { page: pageNumber, limit: pageSize, total, pages: Math.ceil(total / pageSize) },
    });
  }),

  create: asyncRoute(async (req, res) => {
    const institutionId = req.params.institutionId;
    const department = await Department.findOne({
      _id: req.body.department,
      institution: institutionId,
    }).select("_id");
    if (!department) {
      return res.status(400).json({ success: false, message: "Department does not belong to this institution." });
    }

    const faculty = await Faculty.create({
      institution: institutionId,
      employeeId: req.body.employeeId,
      fullName: req.body.fullName,
      email: req.body.email,
      phone: req.body.phone,
      department: department._id,
      designation: req.body.designation,
      employmentType: req.body.employmentType,
      joiningDate: req.body.joiningDate,
      qualifications: req.body.qualifications,
      specialization: req.body.specialization,
    });
    res.status(201).json({ success: true, data: faculty });
  }),

  get: asyncRoute(async (req, res) => {
    const faculty = await Faculty.findOne({
      _id: req.params.facultyId,
      institution: req.params.institutionId,
    }).populate("department", "name code").lean();
    if (!faculty) return res.status(404).json({ success: false, message: "Faculty record not found." });
    res.json({ success: true, data: faculty });
  }),

  update: asyncRoute(async (req, res) => {
    const allowed = [
      "fullName", "email", "phone", "designation", "employmentType",
      "joiningDate", "status", "qualifications", "specialization",
    ];
    const update = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
    if (update.status && !allowedStatuses.includes(update.status)) {
      return res.status(400).json({ success: false, message: "Invalid faculty status." });
    }
    if (update.employmentType && !allowedEmploymentTypes.includes(update.employmentType)) {
      return res.status(400).json({ success: false, message: "Invalid employment type." });
    }
    const faculty = await Faculty.findOneAndUpdate(
      { _id: req.params.facultyId, institution: req.params.institutionId },
      update,
      { new: true, runValidators: true },
    ).populate("department", "name code");
    if (!faculty) return res.status(404).json({ success: false, message: "Faculty record not found." });
    res.json({ success: true, data: faculty });
  }),
};
