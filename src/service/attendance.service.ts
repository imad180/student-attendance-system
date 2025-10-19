import { attendanceRepository } from "../repository/attendanceRepository";
import { studentRepository } from "../repository/studentRepository";
import { AttendanceDTO } from "../dto/attendance.dto";

export class AttendanceService {
  static async markAttendance(data: AttendanceDTO) {
    const student = await studentRepository.findOneBy({ id: data.studentId });
    if (!student) throw new Error("Student not found");

    const attendance = attendanceRepository.create({
      student,
      status: data.status,
    });

    return await attendanceRepository.save(attendance);
  }

  static async getAll() {
    return await attendanceRepository.find({
      relations: ["student"],
    });
  }

  static async getByStudentId(studentId: number) {
    return await attendanceRepository.find({
      where: { student: { id: studentId } },
      relations: ["student"],
    });
  }
}
