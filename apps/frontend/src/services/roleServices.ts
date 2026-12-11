import {
  assignEmployeeToRole,
  createRole,
  getAllRoles,
  removeEmployeeFromRole,
} from "../repositories/roleRepository";
import type { AddRoleForm, Role } from "../types/Department";

export const roleService = {
  async getAllRoles(): Promise<Role[]> {
    return getAllRoles();
  },

  async addRole(input: AddRoleForm, token: string): Promise<Role> {
    const firstName = input.firstName.trim();
    const lastName = input.lastName.trim();
    const title = input.role.trim();
    const errors = validateRoleInput(input);
    if (errors.length > 0) {
      throw new Error(errors.join(" "));
    }

    const existingRole = (await getAllRoles()).find(
      (role) => role.title.trim().toLowerCase() === title.toLowerCase(),
    );
    if (existingRole?.employee) {
      throw new Error(`Role "${existingRole.title}" is already occupied.`);
    }
    if (existingRole) {
      return assignEmployeeToRole(existingRole.id, firstName, lastName, token);
    }

    return createRole({ role: title, firstName, lastName }, token);
  },

  async removeEmployee(roleId: string, token: string): Promise<Role> {
    return removeEmployeeFromRole(roleId, token);
  },
};

function validateRoleInput(input: AddRoleForm): string[] {
  const errors: string[] = [];

  if (input.firstName.trim().length < 3) {
    errors.push("First name must be at least 3 characters long.");
  }
  if (!input.lastName.trim()) {
    errors.push("Last name is required.");
  }
  if (!input.role.trim()) {
    errors.push("Role is required.");
  }

  return errors;
}

