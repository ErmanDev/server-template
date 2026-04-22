"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteStudent = exports.updateStudent = exports.getStudentById = exports.getStudents = exports.createStudent = void 0;
const student_model_1 = require("../models/student.model");
const http_1 = require("../utils/http");
const parseId = (rawId) => {
    const normalized = Array.isArray(rawId) ? rawId[0] : rawId;
    const id = Number(normalized);
    if (Number.isNaN(id)) {
        throw new http_1.AppError("Invalid student id.", 400);
    }
    return id;
};
exports.createStudent = (0, http_1.asyncHandler)(async (req, res) => {
    const { firstName, lastName, email, dateOfBirth, classId } = req.body;
    if (!firstName || !lastName || !email) {
        throw new http_1.AppError("firstName, lastName, and email are required.", 400);
    }
    const student = await student_model_1.StudentModel.create({
        firstName,
        lastName,
        email,
        dateOfBirth,
        classId,
    });
    res.status(201).json({ success: true, data: student });
});
exports.getStudents = (0, http_1.asyncHandler)(async (_req, res) => {
    const students = await student_model_1.StudentModel.findAll();
    res.status(200).json({ success: true, data: students });
});
exports.getStudentById = (0, http_1.asyncHandler)(async (req, res) => {
    const student = await student_model_1.StudentModel.findById(parseId(req.params.id));
    if (!student) {
        throw new http_1.AppError("Student not found.", 404);
    }
    res.status(200).json({ success: true, data: student });
});
exports.updateStudent = (0, http_1.asyncHandler)(async (req, res) => {
    const id = parseId(req.params.id);
    const existing = await student_model_1.StudentModel.findById(id);
    if (!existing) {
        throw new http_1.AppError("Student not found.", 404);
    }
    const updated = await student_model_1.StudentModel.updateById(id, req.body);
    res.status(200).json({ success: true, data: updated });
});
exports.deleteStudent = (0, http_1.asyncHandler)(async (req, res) => {
    const id = parseId(req.params.id);
    const existing = await student_model_1.StudentModel.findById(id);
    if (!existing) {
        throw new http_1.AppError("Student not found.", 404);
    }
    await student_model_1.StudentModel.deleteById(id);
    res.status(200).json({ success: true, message: "Student deleted successfully." });
});
