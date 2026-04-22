import { Request, Response } from "express";
import { TeacherModel } from "../models/teacher.model";
import { AppError, asyncHandler } from "../utils/http";

const parseId = (rawId: unknown): number => {
  const normalized = Array.isArray(rawId) ? rawId[0] : rawId;
  const id = Number(normalized);
  if (Number.isNaN(id)) {
    throw new AppError("Invalid teacher id.", 400);
  }
  return id;
};

export const createTeacher = asyncHandler(async (req: Request, res: Response) => {
  const { firstName, lastName, email, subject } = req.body;

  if (!firstName || !lastName || !email || !subject) {
    throw new AppError("firstName, lastName, email, and subject are required.", 400);
  }

  const teacher = await TeacherModel.create({
    firstName,
    lastName,
    email,
    subject,
  });

  res.status(201).json({ success: true, data: teacher });
});

export const getTeachers = asyncHandler(async (_req: Request, res: Response) => {
  const teachers = await TeacherModel.findAll();
  res.status(200).json({ success: true, data: teachers });
});

export const getTeacherById = asyncHandler(async (req: Request, res: Response) => {
  const teacher = await TeacherModel.findById(parseId(req.params.id));

  if (!teacher) {
    throw new AppError("Teacher not found.", 404);
  }

  res.status(200).json({ success: true, data: teacher });
});

export const updateTeacher = asyncHandler(async (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  const existing = await TeacherModel.findById(id);

  if (!existing) {
    throw new AppError("Teacher not found.", 404);
  }

  const updated = await TeacherModel.updateById(id, req.body);
  res.status(200).json({ success: true, data: updated });
});

export const deleteTeacher = asyncHandler(async (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  const existing = await TeacherModel.findById(id);

  if (!existing) {
    throw new AppError("Teacher not found.", 404);
  }

  await TeacherModel.deleteById(id);
  res.status(200).json({ success: true, message: "Teacher deleted successfully." });
});
