import { prisma } from "../config/db";

export type CreateTeacherInput = {
  firstName: string;
  lastName: string;
  email: string;
  subject: string;
};

export type UpdateTeacherInput = Partial<CreateTeacherInput>;

export class TeacherModel {
  static create(data: CreateTeacherInput) {
    return prisma.teacher.create({
      data,
      include: { classes: true },
    });
  }

  static findAll() {
    return prisma.teacher.findMany({
      include: { classes: true },
      orderBy: { id: "asc" },
    });
  }

  static findById(id: number) {
    return prisma.teacher.findUnique({
      where: { id },
      include: { classes: true },
    });
  }

  static updateById(id: number, data: UpdateTeacherInput) {
    return prisma.teacher.update({
      where: { id },
      data,
      include: { classes: true },
    });
  }

  static deleteById(id: number) {
    return prisma.teacher.delete({
      where: { id },
    });
  }
}
