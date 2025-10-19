import { Router } from "express";
import { AttendanceController } from "../controllers/attendance.controller";

const router = Router();

router.post("/", AttendanceController.mark);
router.get("/", AttendanceController.getAll);
router.get("/:studentId", AttendanceController.getByStudent);

export default router;
