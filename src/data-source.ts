import "reflect-metadata"
import { DataSource } from "typeorm";
import dotenv from "dotenv";
import { Student } from "./entity/Student";
import { Admin } from "./entity/Admin";
import { Teacher } from "./entity/Teacher";
import { Subject } from "./entity/Subject";
import { Attendance } from "./entity/Attendance";
import { ClassEntity } from "./entity/SchoolClass";

dotenv.config();


export const AppDataSource = new DataSource({
  type: "postgres" as const,
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 5432,
  username: process.env.DB_USER || "postgres",
  password: process.env.DB_PASS || "981011",
  database: process.env.DB_NAME || "student_attendance",
   entities: [Student, Teacher, Subject, ClassEntity, Admin, Attendance,],
  synchronize: true,
  logging: true,
});

