"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClassRoomModel = void 0;
const db_1 = require("../config/db");
class ClassRoomModel {
    static create(data) {
        return db_1.prisma.classRoom.create({
            data,
            include: { teacher: true, students: true },
        });
    }
    static findAll() {
        return db_1.prisma.classRoom.findMany({
            include: { teacher: true, students: true },
            orderBy: { id: "asc" },
        });
    }
    static findById(id) {
        return db_1.prisma.classRoom.findUnique({
            where: { id },
            include: { teacher: true, students: true },
        });
    }
    static updateById(id, data) {
        return db_1.prisma.classRoom.update({
            where: { id },
            data,
            include: { teacher: true, students: true },
        });
    }
    static deleteById(id) {
        return db_1.prisma.classRoom.delete({
            where: { id },
        });
    }
}
exports.ClassRoomModel = ClassRoomModel;
