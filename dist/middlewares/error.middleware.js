"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorMiddleware = void 0;
const http_1 = require("../utils/http");
const errorMiddleware = (error, _req, res, _next) => {
    const statusCode = error instanceof http_1.AppError ? error.statusCode : 500;
    const message = error.message || "Internal server error.";
    res.status(statusCode).json({
        success: false,
        message,
    });
};
exports.errorMiddleware = errorMiddleware;
