import { AppDataSource } from "../data-source";
import { Attendance } from "../entity/Attendance";

export const attendanceRepository = AppDataSource.getRepository(Attendance);
