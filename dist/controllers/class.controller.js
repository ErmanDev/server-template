"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteClassRoom = exports.updateClassRoom = exports.getClassRoomById = exports.getClassRooms = exports.createClassRoom = void 0;
const class_model_1 = require("../models/class.model");
const http_1 = require("../utils/http");
const parseId = (rawId) => {
    const normalized = Array.isArray(rawId) ? rawId[0] : rawId;
    const id = Number(normalized);
    if (Number.isNaN(id)) {
        throw new http_1.AppError("Invalid class id.", 400);
    }
    return id;
};
exports.createClassRoom = (0, http_1.asyncHandler)(async (req, res) => {
    const { name, section, capacity, teacherId } = req.body;
    if (!name || !section || typeof capacity !== "number") {
        throw new http_1.AppError("name, section, and numeric capacity are required.", 400);
    }
    const classRoom = await class_model_1.ClassRoomModel.create({
        name,
        section,
        capacity,
        teacherId,
    });
    res.status(201).json({ success: true, data: classRoom });
});
exports.getClassRooms = (0, http_1.asyncHandler)(async (_req, res) => {
    const classRooms = await class_model_1.ClassRoomModel.findAll();
    res.status(200).json({ success: true, data: classRooms });
});
exports.getClassRoomById = (0, http_1.asyncHandler)(async (req, res) => {
    const classRoom = await class_model_1.ClassRoomModel.findById(parseId(req.params.id));
    if (!classRoom) {
        throw new http_1.AppError("Class not found.", 404);
    }
    res.status(200).json({ success: true, data: classRoom });
});
exports.updateClassRoom = (0, http_1.asyncHandler)(async (req, res) => {
    const id = parseId(req.params.id);
    const existing = await class_model_1.ClassRoomModel.findById(id);
    if (!existing) {
        throw new http_1.AppError("Class not found.", 404);
    }
    const updated = await class_model_1.ClassRoomModel.updateById(id, req.body);
    res.status(200).json({ success: true, data: updated });
});
exports.deleteClassRoom = (0, http_1.asyncHandler)(async (req, res) => {
    const id = parseId(req.params.id);
    const existing = await class_model_1.ClassRoomModel.findById(id);
    if (!existing) {
        throw new http_1.AppError("Class not found.", 404);
    }
    await class_model_1.ClassRoomModel.deleteById(id);
    res.status(200).json({ success: true, message: "Class deleted successfully." });
});
