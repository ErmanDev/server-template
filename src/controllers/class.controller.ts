import { Request, Response } from "express";
import { ClassRoomModel } from "../models/class.model";
import { AppError, asyncHandler } from "../utils/http";

const parseId = (rawId: unknown): number => {
  const normalized = Array.isArray(rawId) ? rawId[0] : rawId;
  const id = Number(normalized);
  if (Number.isNaN(id)) {
    throw new AppError("Invalid class id.", 400);
  }
  return id;
};

export const createClassRoom = asyncHandler(async (req: Request, res: Response) => {
  const { name, section, capacity, teacherId } = req.body;

  if (!name || !section || typeof capacity !== "number") {
    throw new AppError("name, section, and numeric capacity are required.", 400);
  }

  const classRoom = await ClassRoomModel.create({
    name,
    section,
    capacity,
    teacherId,
  });

  res.status(201).json({ success: true, data: classRoom });
});

export const getClassRooms = asyncHandler(async (_req: Request, res: Response) => {
  const classRooms = await ClassRoomModel.findAll();
  res.status(200).json({ success: true, data: classRooms });
});

export const getClassRoomById = asyncHandler(async (req: Request, res: Response) => {
  const classRoom = await ClassRoomModel.findById(parseId(req.params.id));

  if (!classRoom) {
    throw new AppError("Class not found.", 404);
  }

  res.status(200).json({ success: true, data: classRoom });
});

export const updateClassRoom = asyncHandler(async (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  const existing = await ClassRoomModel.findById(id);

  if (!existing) {
    throw new AppError("Class not found.", 404);
  }

  const updated = await ClassRoomModel.updateById(id, req.body);
  res.status(200).json({ success: true, data: updated });
});

export const deleteClassRoom = asyncHandler(async (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  const existing = await ClassRoomModel.findById(id);

  if (!existing) {
    throw new AppError("Class not found.", 404);
  }

  await ClassRoomModel.deleteById(id);
  res.status(200).json({ success: true, message: "Class deleted successfully." });
});
