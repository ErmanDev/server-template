"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TeacherModel = void 0;
const db_1 = require("../config/db");
class TeacherModel {
    static create(data) {
        return db_1.prisma.teacher.create({
            data,
            include: { classes: true },
        });
    }
    static findAll() {
        return db_1.prisma.teacher.findMany({
            include: { classes: true },
            orderBy: { id: "asc" },
        });
    }
    static findById(id) {
        return db_1.prisma.teacher.findUnique({
            where: { id },
            include: { classes: true },
        });
    }
    static updateById(id, data) {
        return db_1.prisma.teacher.update({
            where: { id },
            data,
            include: { classes: true },
        });
    }
    static deleteById(id) {
        return db_1.prisma.teacher.delete({
            where: { id },
        });
    }
}
exports.TeacherModel = TeacherModel;
