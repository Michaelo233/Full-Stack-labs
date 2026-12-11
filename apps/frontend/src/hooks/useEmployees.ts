import { useAuth } from "@clerk/react";
import { useEffect, useState } from "react";
import { addEmployeeService } from "../services/employeeServices";
import type { AddEmployeeForm, Department } from "../types/Department";

export function useEmployees() {
  const { getToken, isSignedIn } = useAuth();
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function loadDepartments() {
      try {
        const loadedDepartments =
          await addEmployeeService.getAllDepartments();

        if (!ignore) {
          setDepartments(loadedDepartments);
        }
      } catch (error) {
        if (!ignore) {
          setError(
            error instanceof Error
              ? error.message
              : "Unable to load departments.",
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadDepartments();

    return () => {
      ignore = true;
    };
  }, []);

  async function addEmployee(input: AddEmployeeForm): Promise<boolean> {
    setError(null);

    try {
      if (!isSignedIn) {
        throw new Error("Sign in to add employees.");
      }
      const token = await getToken();
      if (!token) {
        throw new Error("Unable to authenticate your request.");
      }

      const updatedDepartment =
        await addEmployeeService.addEmployee(input, token);

      setDepartments((current) =>
        current.map((department) =>
          department.id === updatedDepartment.id
            ? updatedDepartment
            : department,
        ),
      );

      return true;
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to add employee.",
      );

      return false;
    }
  }

  async function removeEmployee(employeeId: string): Promise<boolean> {
    setError(null);

    try {
      if (!isSignedIn) {
        throw new Error("Sign in to remove employees.");
      }
      const token = await getToken();
      if (!token) {
        throw new Error("Unable to authenticate your request.");
      }

      await addEmployeeService.removeEmployee(employeeId, token);
      setDepartments((current) =>
        current.map((department) => ({
          ...department,
          employees: department.employees.filter(
            (employee) => employee.id !== employeeId,
          ),
        })),
      );
      return true;
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Unable to remove employee.",
      );
      return false;
    }
  }

  return {
    departments,
    loading,
    error,
    addEmployee,
    removeEmployee,
  };
}
