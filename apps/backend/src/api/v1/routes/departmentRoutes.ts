import { Router } from "express";
import { requireAuth } from "@clerk/express";
import { departmentController } from "../controllers/departmentController";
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

export { departmentRoutes };