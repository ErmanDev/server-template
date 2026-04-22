import { Router } from "express";
import {
  createClassRoom,
  deleteClassRoom,
  getClassRoomById,
  getClassRooms,
  updateClassRoom,
} from "../controllers/class.controller";

const classRoomRouter = Router();

classRoomRouter.post("/", createClassRoom);
classRoomRouter.get("/", getClassRooms);
classRoomRouter.get("/:id", getClassRoomById);
classRoomRouter.put("/:id", updateClassRoom);
classRoomRouter.delete("/:id", deleteClassRoom);

export { classRoomRouter };
