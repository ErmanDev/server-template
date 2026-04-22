import { prisma } from "../config/db";

export type CreateStudentInput = {
  firstName: string;
  lastName: string;
  email: string;
  dateOfBirth?: string;
  classId?: number;
};

export type UpdateStudentInput = Partial<CreateStudentInput>;

export class StudentModel {
  static create(data: CreateStudentInput) {
    return prisma.student.create({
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
    return prisma.student.findMany({
      include: { classRoom: true },
      orderBy: { id: "asc" },
    });
  }

  static findById(id: number) {
    return prisma.student.findUnique({
      where: { id },
      include: { classRoom: true },
    });
  }

  static updateById(id: number, data: UpdateStudentInput) {
    return prisma.student.update({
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

  static deleteById(id: number) {
    return prisma.student.delete({
      where: { id },
    });
  }
}
