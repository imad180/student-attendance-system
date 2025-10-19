import { Request, Response } from "express";

export class StudentController {
  static async getAllStudents(req: Request, res: Response) {
    return res.json({ message: "List of all students" });
  }

  static async createStudent(req: Request, res: Response) {
    const { name, rollNumber } = req.body;
    return res.json({ message: `Student ${name} with roll ${rollNumber} created.` });
  }
}
