import { Router } from "express";
import { requireAuth } from "@clerk/express";
import { roleController } from "../controllers/roleController";
import {
  validateAddRole,
  validateAssignEmployee,
} from "../validations/emloyeeValidation";

const roleRouter = Router();

roleRouter.get("/", roleController.getAllRoles);
roleRouter.post("/", requireAuth(), validateAddRole, roleController.addRole);
roleRouter.post(
  "/:roleId/assign",
  requireAuth(),
  validateAssignEmployee,
  roleController.assignEmployee,
);

export default roleRouter;