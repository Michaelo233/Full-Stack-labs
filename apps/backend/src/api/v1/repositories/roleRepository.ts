import { Guid } from "guid-typescript";
import { roleData } from "../data/roles";
import type { Role } from "../types/department";

let roles: Role[] = roleData.map((role) => ({
  ...role,
  employee: role.employee ? { ...role.employee } : undefined,
}));

export async function getAllRoles(): Promise<Role[]> {
  return [...roles]
    .sort((left, right) => left.title.localeCompare(right.title))
    .map((role) => ({
      ...role,
      employee: role.employee ? { ...role.employee } : undefined,
    }));
}

export async function createRole(
  title: string,
  firstName: string,
  lastName: string,
): Promise<Role> {
  const employee = {
    id: Guid.create().toString(),
    firstName: firstName.trim(),
    lastName: lastName.trim(),
  };
  const role: Role = {
    id: Guid.create().toString(),
    title: title.trim(),
    employee,
  };

  roles = [...roles, role];
  return { ...role, employee: { ...employee } };
}

export async function assignEmployeeToRole(
  roleId: string,
  firstName: string,
  lastName: string,
): Promise<Role> {
  const role = roles.find((item) => item.id === roleId);
  if (!role) {
    throw new Error(`Role with id "${roleId}" not found.`);
  }
  if (role.employee) {
    throw new Error(`Role "${role.title}" is already occupied.`);
  }

  const employee = {
    id: Guid.create().toString(),
    firstName: firstName.trim(),
    lastName: lastName.trim(),
  };
  const updatedRole: Role = {
    ...role,
    employee,
  };
  roles = roles.map((item) => (item.id === roleId ? updatedRole : item));

  return { ...updatedRole, employee: { ...employee } };
}
