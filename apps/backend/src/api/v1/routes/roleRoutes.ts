import { Router } from "express";
import { roleController } from "../controllers/roleController";
import {
  validateAddRole,
  validateAssignEmployee,
} from "../validations/emloyeeValidation";

const roleRouter = Router();

roleRouter.get("/", roleController.getAllRoles);
roleRouter.post("/", validateAddRole, roleController.addRole);
roleRouter.post(
  "/:roleId/assign",
  validateAssignEmployee,
  roleController.assignEmployee,
);

export default roleRouter;