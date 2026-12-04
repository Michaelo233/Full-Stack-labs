import { Guid } from "guid-typescript";
import { departmentData } from "../data/departments";
import type {
  AddEmployeeForm,
  Department,
} from "../types/department";

let departments: Department[] = departmentData.map((department) => ({
  ...department,
  employees: department.employees.map((employee) => ({ ...employee })),
}));

export async function getAllDepartments(): Promise<Department[]> {
  return [...departments]
    .sort((left, right) => left.name.localeCompare(right.name))
    .map((department) => ({
      ...department,
      employees: [...department.employees]
        .sort((left, right) => left.lastName.localeCompare(right.lastName))
        .map((employee) => ({ ...employee })),
    }));
}

export async function addEmployeeToDepartment(
  input: AddEmployeeForm,
): Promise<Department> {
  const department = departments.find(
    (item) => item.name.toLowerCase() === input.department.trim().toLowerCase(),
  );

  if (!department) {
    throw new Error(`Department with name "${input.department}" not found.`);
  }

  const updatedDepartment = {
    ...department,
    employees: [
      ...department.employees,
      {
        id: Guid.create().toString(),
        firstName: input.employeeFirstName.trim(),
        lastName: input.employeeLastName.trim(),
      },
    ],
  };
  departments = departments.map((item) =>
    item.id === department.id ? updatedDepartment : item,
  );

  return {
    ...updatedDepartment,
    employees: updatedDepartment.employees.map((employee) => ({ ...employee })),
  };
}
