import { Router } from "express";
import { requireAuth } from "@clerk/express";
import { departmentController } from "../controllers/departmentController";
import { requireAdmin } from "../middleware/requireAdmin";
import { validateAddEmployee } from "../validations/emloyeeValidation";
const departmentRoutes = Router();

departmentRoutes.get(
    "/",
    departmentController.getAllDepartments);
    
    departmentRoutes.post(
        "/",
        requireAuth(),
        validateAddEmployee,
        departmentController.addEmployee);

departmentRoutes.delete(
    "/employees/:employeeId",
    requireAuth(),
    requireAdmin,
    departmentController.removeEmployee);

export { departmentRoutes };