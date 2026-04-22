import { Router } from "express";
import { classRoomRouter } from "./class.routes";
import { studentRouter } from "./student.routes";
import { teacherRouter } from "./teacher.routes";

const apiRouter = Router();

apiRouter.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "School management server is running.",
  });
});

apiRouter.use("/students", studentRouter);
apiRouter.use("/teachers", teacherRouter);
apiRouter.use("/classes", classRoomRouter);

export { apiRouter };
