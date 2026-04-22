"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTeacher = exports.updateTeacher = exports.getTeacherById = exports.getTeachers = exports.createTeacher = void 0;
const teacher_model_1 = require("../models/teacher.model");
const http_1 = require("../utils/http");
const parseId = (rawId) => {
    const normalized = Array.isArray(rawId) ? rawId[0] : rawId;
    const id = Number(normalized);
    if (Number.isNaN(id)) {
        throw new http_1.AppError("Invalid teacher id.", 400);
    }
    return id;
};
exports.createTeacher = (0, http_1.asyncHandler)(async (req, res) => {
    const { firstName, lastName, email, subject } = req.body;
    if (!firstName || !lastName || !email || !subject) {
        throw new http_1.AppError("firstName, lastName, email, and subject are required.", 400);
    }
    const teacher = await teacher_model_1.TeacherModel.create({
        firstName,
        lastName,
        email,
        subject,
    });
    res.status(201).json({ success: true, data: teacher });
});
exports.getTeachers = (0, http_1.asyncHandler)(async (_req, res) => {
    const teachers = await teacher_model_1.TeacherModel.findAll();
    res.status(200).json({ success: true, data: teachers });
});
exports.getTeacherById = (0, http_1.asyncHandler)(async (req, res) => {
    const teacher = await teacher_model_1.TeacherModel.findById(parseId(req.params.id));
    if (!teacher) {
        throw new http_1.AppError("Teacher not found.", 404);
    }
    res.status(200).json({ success: true, data: teacher });
});
exports.updateTeacher = (0, http_1.asyncHandler)(async (req, res) => {
    const id = parseId(req.params.id);
    const existing = await teacher_model_1.TeacherModel.findById(id);
    if (!existing) {
        throw new http_1.AppError("Teacher not found.", 404);
    }
    const updated = await teacher_model_1.TeacherModel.updateById(id, req.body);
    res.status(200).json({ success: true, data: updated });
});
exports.deleteTeacher = (0, http_1.asyncHandler)(async (req, res) => {
    const id = parseId(req.params.id);
    const existing = await teacher_model_1.TeacherModel.findById(id);
    if (!existing) {
        throw new http_1.AppError("Teacher not found.", 404);
    }
    await teacher_model_1.TeacherModel.deleteById(id);
    res.status(200).json({ success: true, message: "Teacher deleted successfully." });
});
