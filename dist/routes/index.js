"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.apiRouter = void 0;
const express_1 = require("express");
const class_routes_1 = require("./class.routes");
const student_routes_1 = require("./student.routes");
const teacher_routes_1 = require("./teacher.routes");
const apiRouter = (0, express_1.Router)();
exports.apiRouter = apiRouter;
apiRouter.get("/health", (_req, res) => {
    res.status(200).json({
        success: true,
        message: "School management server is running.",
    });
});
apiRouter.use("/students", student_routes_1.studentRouter);
apiRouter.use("/teachers", teacher_routes_1.teacherRouter);
apiRouter.use("/classes", class_routes_1.classRoomRouter);
