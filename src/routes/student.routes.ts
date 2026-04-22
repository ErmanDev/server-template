import { Router } from "express";
import {
  createStudent,
  deleteStudent,
  getStudentById,
  getStudents,
  updateStudent,
} from "../controllers/student.controller";

const studentRouter = Router();

studentRouter.post("/", createStudent);
studentRouter.get("/", getStudents);
studentRouter.get("/:id", getStudentById);
studentRouter.put("/:id", updateStudent);
studentRouter.delete("/:id", deleteStudent);

export { studentRouter };
