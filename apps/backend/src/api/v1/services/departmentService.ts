import {
  addEmployeeToDepartment,
  getAllDepartments,
  removeEmployee,
} from "../repositories/departmentRepository";
import type { AddEmployeeForm } from "../types/department";

export const departmentService = {
  getAll() {
    return getAllDepartments();
  },

  addEmployee(input: AddEmployeeForm) {
    return addEmployeeToDepartment(input);
  },

  removeEmployee(employeeId: string) {
    return removeEmployee(employeeId);
  },
};