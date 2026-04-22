import { Request, Response } from "express";
import { StudentModel } from "../models/student.model";
import { AppError, asyncHandler } from "../utils/http";

const parseId = (rawId: unknown): number => {
  const normalized = Array.isArray(rawId) ? rawId[0] : rawId;
  const id = Number(normalized);
  if (Number.isNaN(id)) {
    throw new AppError("Invalid student id.", 400);
  }
  return id;
};

export const createStudent = asyncHandler(async (req: Request, res: Response) => {
  const { firstName, lastName, email, dateOfBirth, classId } = req.body;

  if (!firstName || !lastName || !email) {
    throw new AppError("firstName, lastName, and email are required.", 400);
  }

  const student = await StudentModel.create({
    firstName,
    lastName,
    email,
    dateOfBirth,
    classId,
  });

  res.status(201).json({ success: true, data: student });
});

export const getStudents = asyncHandler(async (_req: Request, res: Response) => {
  const students = await StudentModel.findAll();
  res.status(200).json({ success: true, data: students });
});

export const getStudentById = asyncHandler(async (req: Request, res: Response) => {
  const student = await StudentModel.findById(parseId(req.params.id));

  if (!student) {
    throw new AppError("Student not found.", 404);
  }

  res.status(200).json({ success: true, data: student });
});

export const updateStudent = asyncHandler(async (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  const existing = await StudentModel.findById(id);

  if (!existing) {
    throw new AppError("Student not found.", 404);
  }

  const updated = await StudentModel.updateById(id, req.body);
  res.status(200).json({ success: true, data: updated });
});

export const deleteStudent = asyncHandler(async (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  const existing = await StudentModel.findById(id);

  if (!existing) {
    throw new AppError("Student not found.", 404);
  }

  await StudentModel.deleteById(id);
  res.status(200).json({ success: true, message: "Student deleted successfully." });
});
