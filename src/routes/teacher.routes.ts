import { Router } from "express";
import {
  createTeacher,
  deleteTeacher,
  getTeacherById,
  getTeachers,
  updateTeacher,
} from "../controllers/teacher.controller";

const teacherRouter = Router();

teacherRouter.post("/", createTeacher);
teacherRouter.get("/", getTeachers);
teacherRouter.get("/:id", getTeacherById);
teacherRouter.put("/:id", updateTeacher);
teacherRouter.delete("/:id", deleteTeacher);

export { teacherRouter };
