import { Router } from "express";
import { StudentController } from "../controllers/student.controller";

const router = Router();

// Example routes
router.get("/", StudentController.getAllStudents);
router.post("/", StudentController.createStudent);

export default router;

