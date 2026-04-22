"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StudentModel = void 0;
const db_1 = require("../config/db");
class StudentModel {
    static create(data) {
        return db_1.prisma.student.create({
            data: {
                firstName: data.firstName,
                lastName: data.lastName,
                email: data.email,
                dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth) : undefined,
                classId: data.classId,
            },
            include: { classRoom: true },
        });
    }
    static findAll() {
        return db_1.prisma.student.findMany({
            include: { classRoom: true },
            orderBy: { id: "asc" },
        });
    }
    static findById(id) {
        return db_1.prisma.student.findUnique({
            where: { id },
            include: { classRoom: true },
        });
    }
    static updateById(id, data) {
        return db_1.prisma.student.update({
            where: { id },
            data: {
                firstName: data.firstName,
                lastName: data.lastName,
                email: data.email,
                dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth) : undefined,
                classId: data.classId,
            },
            include: { classRoom: true },
        });
    }
    static deleteById(id) {
        return db_1.prisma.student.delete({
            where: { id },
        });
    }
}
exports.StudentModel = StudentModel;
