import type { Request, Response } from "express";
import type { AddRoleForm, Employee } from "../types/department";
import { roleService } from "../services/roleService";

export const roleController = {
  async getAllRoles(_req: Request, res: Response) {
    try {
        const roles = await roleService.getAllRoles();
        res.status(200).json(roles);
    } catch {
        res.status(500).json({ error: "Failed to fetch roles" });
    }
  },

  async addRole(req: Request, res: Response) {
    try {
        const role = await roleService.addRole(req.body as AddRoleForm);
        res.status(201).json(role);
    } catch {
        res.status(500).json({ error: "Failed to add role" });
    }
  },

  async assignEmployee(req: Request<{ roleId: string }>, res: Response) {
    try {
      const employee = req.body as Pick<Employee, "firstName" | "lastName">;
      const role = await roleService.assignEmployee(
        req.params.roleId,
        employee.firstName,
        employee.lastName,
      );
      res.status(200).json(role);
    } catch {
      res.status(500).json({ error: "Failed to assign employee to role" });
    }
  },

  async removeEmployee(req: Request<{ roleId: string }>, res: Response) {
    try {
      const role = await roleService.removeEmployee(req.params.roleId);
      res.status(200).json(role);
    } catch {
      res.status(500).json({ error: "Failed to remove employee from role" });
    }
  }
};