import {
  assignEmployeeToRole,
  createRole,
  getAllRoles,
} from "../repositories/roleRepository";
import type { AddRoleForm, Role } from "../types/department";

export const roleService = {
  async getAllRoles(): Promise<Role[]> {
    return getAllRoles();
  },

  async addRole(input: AddRoleForm): Promise<Role> {
    return createRole(input.role, input.firstName, input.lastName);
  },

  async assignEmployee(roleId: string, firstName: string, lastName: string): Promise<Role> {
    return assignEmployeeToRole(roleId, firstName, lastName);
  },
};