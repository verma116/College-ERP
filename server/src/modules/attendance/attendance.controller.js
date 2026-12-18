import { AttendanceSession } from "../../models/AttendanceSession.js";
import { AttendanceRecord } from "../../models/AttendanceRecord.js";
import { Faculty } from "../../models/Faculty.js";
import { Student } from "../../models/Student.js";
import { Subject } from "../../models/Subject.js";

const asyncRoute = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
const recordStatuses = ["present", "absent", "late", "excused"];

function isFacultyOwner(req, faculty) {
  if (!req.user.roles?.includes("faculty")) return true;
  return faculty.user && faculty.user.toString() === req.user._id.toString();
}

export const attendanceController = {
  listSessions: asyncRoute(async (req, res) => {
    const filter = { institution: req.params.institutionId };
    if (typeof req.query.subject === "string" && req.query.subject) filter.subject = req.query.subject;
    if (typeof req.query.date === "string" && req.query.date) {
      const date = new Date(req.query.date);
      if (Number.isNaN(date.getTime())) return res.status(400).json({ success: false, message: "Invalid date filter." });
      const start = new Date(date); start.setHours(0, 0, 0, 0);
      const end = new Date(start); end.setDate(end.getDate() + 1);
      filter.sessionDate = { $gte: start, $lt: end };
    }
    const sessions = await AttendanceSession.find(filter)
      .populate("subject", "code name program academicTerm")
      .populate("faculty", "employeeId fullName")
      .sort({ sessionDate: -1, sessionNumber: 1 }).lean();
    res.json({ success: true, data: sessions });
  }),

  createSession: asyncRoute(async (req, res) => {
    const institutionId = req.params.institutionId;
    const [subject, faculty] = await Promise.all([
      Subject.findOne({ _id: req.body.subject, institution: institutionId }).select("_id department"),
      Faculty.findOne({ _id: req.body.faculty, institution: institutionId, status: "active" }).select("_id department user"),
    ]);
    if (!subject || !faculty || subject.department.toString() !== faculty.department.toString()) {
      return res.status(400).json({ success: false, message: "Subject and active faculty must belong to this institution and department." });
    }
    if (!isFacultyOwner(req, faculty)) {
      return res.status(403).json({ success: false, message: "Faculty can create sessions only for their own linked profile." });
    }
    const sessionDate = new Date(req.body.sessionDate);
    if (Number.isNaN(sessionDate.getTime())) {
      return res.status(400).json({ success: false, message: "A valid sessionDate is required." });
    }
    sessionDate.setHours(0, 0, 0, 0);
    const session = await AttendanceSession.create({
      institution: institutionId,
      subject: subject._id,
      faculty: faculty._id,
      sessionDate,
      sessionNumber: req.body.sessionNumber,
      topic: req.body.topic,
      createdBy: req.user._id,
    });
    res.status(201).json({ success: true, data: session });
  }),

  markRecords: asyncRoute(async (req, res) => {
    const session = await AttendanceSession.findOne({
      _id: req.params.sessionId,
      institution: req.params.institutionId,
    }).populate("subject", "program department");
    if (!session) return res.status(404).json({ success: false, message: "Attendance session not found." });
    if (session.status !== "open") return res.status(409).json({ success: false, message: "This attendance session is locked." });

    const faculty = await Faculty.findOne({ _id: session.faculty, institution: req.params.institutionId }).select("user");
    if (faculty && !isFacultyOwner(req, faculty)) {
      return res.status(403).json({ success: false, message: "Faculty can mark attendance only for their own sessions." });
    }

    const records = req.body.records;
    if (!Array.isArray(records) || records.length === 0 || records.length > 500) {
      return res.status(400).json({ success: false, message: "Provide between 1 and 500 attendance records." });
    }
    const studentIds = records.map((record) => String(record.student || ""));
    if (new Set(studentIds).size !== studentIds.length) {
      return res.status(400).json({ success: false, message: "A student can appear only once in a session submission." });
    }
    if (records.some((record) => !recordStatuses.includes(record.status))) {
      return res.status(400).json({ success: false, message: "Each record must use present, absent, late or excused status." });
    }

    const students = await Student.find({
      _id: { $in: studentIds },
      institution: req.params.institutionId,
      program: session.subject.program,
      enrollmentStatus: "active",
    }).select("_id");
    if (students.length !== studentIds.length) {
      return res.status(400).json({ success: false, message: "Every student must be active, belong to this institution and be enrolled in the subject program." });
    }

    const markedAt = new Date();
    const operations = records.map((record) => ({
      updateOne: {
        filter: { institution: req.params.institutionId, session: session._id, student: record.student },
        update: {
          $set: {
            institution: req.params.institutionId,
            session: session._id,
            student: record.student,
            status: record.status,
            remarks: record.remarks,
            markedBy: req.user._id,
            markedAt,
          },
        },
        upsert: true,
      },
    }));
    await AttendanceRecord.bulkWrite(operations, { ordered: true });
    res.json({ success: true, message: "Attendance records saved.", data: { saved: operations.length } });
  }),

  listRecords: asyncRoute(async (req, res) => {
    const session = await AttendanceSession.findOne({
      _id: req.params.sessionId,
      institution: req.params.institutionId,
    }).select("_id faculty");
    if (!session) return res.status(404).json({ success: false, message: "Attendance session not found." });
    const faculty = await Faculty.findOne({ _id: session.faculty, institution: req.params.institutionId }).select("user");
    if (faculty && !isFacultyOwner(req, faculty)) {
      return res.status(403).json({ success: false, message: "Faculty can view attendance only for their own sessions." });
    }
    const records = await AttendanceRecord.find({
      institution: req.params.institutionId,
      session: session._id,
    }).populate("student", "admissionNumber fullName").sort({ "student.fullName": 1 }).lean();
    res.json({ success: true, data: records });
  }),
};
