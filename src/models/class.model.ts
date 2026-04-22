import { prisma } from "../config/db";

export type CreateClassRoomInput = {
  name: string;
  section: string;
  capacity: number;
  teacherId?: number;
};

export type UpdateClassRoomInput = Partial<CreateClassRoomInput>;

export class ClassRoomModel {
  static create(data: CreateClassRoomInput) {
    return prisma.classRoom.create({
      data,
      include: { teacher: true, students: true },
    });
  }

  static findAll() {
    return prisma.classRoom.findMany({
      include: { teacher: true, students: true },
      orderBy: { id: "asc" },
    });
  }

  static findById(id: number) {
    return prisma.classRoom.findUnique({
      where: { id },
      include: { teacher: true, students: true },
    });
  }

  static updateById(id: number, data: UpdateClassRoomInput) {
    return prisma.classRoom.update({
      where: { id },
      data,
      include: { teacher: true, students: true },
    });
  }

  static deleteById(id: number) {
    return prisma.classRoom.delete({
      where: { id },
    });
  }
}
