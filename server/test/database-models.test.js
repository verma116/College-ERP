import test from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";
import { Institution } from "../src/models/Institution.js";
import { Department } from "../src/models/Department.js";
import { AcademicYear } from "../src/models/AcademicYear.js";
import { Program } from "../src/models/Program.js";

test("institution requires identity fields and accepts configurable academic settings", async () => {
  const invalid = new Institution({});
  await assert.rejects(invalid.validate());

  const valid = new Institution({
    name: "Example College",
    code: "EXC",
    slug: "example-college",
    institutionType: "autonomous",
    academicConfiguration: { model: "trimester", gradingScaleName: "10-point" },
  });
  await valid.validate();
  assert.equal(valid.academicConfiguration.model, "trimester");
});

test("department requires an institution relationship and a code", async () => {
  const missing = new Department({ name: "Computer Science" });
  await assert.rejects(missing.validate());

  const valid = new Department({
    institution: new mongoose.Types.ObjectId(),
    name: "Computer Science",
    code: "CSE",
  });
  await valid.validate();
});

test("academic year rejects an end date that is not after its start date", async () => {
  const academicYear = new AcademicYear({
    institution: new mongoose.Types.ObjectId(),
    name: "Academic Year",
    code: "AY-TEST",
    startDate: new Date("2026-06-01T00:00:00.000Z"),
    endDate: new Date("2026-05-31T00:00:00.000Z"),
  });

  await assert.rejects(academicYear.validate(), (error) => {
    assert.ok(error.errors.endDate);
    return true;
  });
});

test("program enforces a positive, bounded duration and institution relationships", async () => {
  const invalid = new Program({
    name: "Bachelor Program",
    code: "BP",
    awardName: "Bachelor",
    durationSemesters: 0,
  });
  await assert.rejects(invalid.validate());

  const valid = new Program({
    institution: new mongoose.Types.ObjectId(),
    department: new mongoose.Types.ObjectId(),
    name: "Bachelor Program",
    code: "BP",
    awardName: "Bachelor",
    durationSemesters: 8,
  });
  await valid.validate();
});

test("institution-scoped uniqueness indexes are declared", () => {
  const departmentIndexes = Department.schema.indexes();
  const programIndexes = Program.schema.indexes();
  assert.ok(departmentIndexes.some(([keys, options]) =>
    keys.institution === 1 && keys.code === 1 && options.unique === true));
  assert.ok(programIndexes.some(([keys, options]) =>
    keys.institution === 1 && keys.code === 1 && options.unique === true));
});
