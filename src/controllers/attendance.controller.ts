import { Request, Response } from "express";
import { AttendanceService } from "../service/attendance.service";

export class AttendanceController {
  static async mark(req: Request, res: Response) {
    try {
      const result = await AttendanceService.markAttendance(req.body);
      res.status(201).json(result);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  static async getAll(req: Request, res: Response) {
    try {
      const result = await AttendanceService.getAll();
      res.json(result);
    } catch (error) {
      res.status(500).json({ message: "Error fetching attendance records" });
    }
  }

  static async getByStudent(req: Request, res: Response) {
    try {
      const studentId = Number(req.params.studentId);
      const result = await AttendanceService.getByStudentId(studentId);
      res.json(result);
    } catch (error) {
      res.status(500).json({ message: "Error fetching student's attendance" });
    }
  }
}
