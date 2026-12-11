import { useAuth } from "@clerk/react";
import { useEffect, useState } from "react";
import { roleService } from "../services/roleServices";
import type { AddRoleForm, Role } from "../types/Department";

export function useOrganizationRoles() {
  const { getToken, isSignedIn } = useAuth();
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function loadRoles() {
      try {
        const loadedRoles = await roleService.getAllRoles();
        if (!ignore) {
          setRoles(loadedRoles);
        }
      } catch (error) {
        if (!ignore) {
          setError(
            error instanceof Error ? error.message : "Unable to load roles.",
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadRoles();
    return () => {
      ignore = true;
    };
  }, []);

  async function addRole(input: AddRoleForm): Promise<boolean> {
    setError(null);
    try {
      if (!isSignedIn) {
        throw new Error("Sign in to add or assign roles.");
      }
      const token = await getToken();
      if (!token) {
        throw new Error("Unable to authenticate your request.");
      }
      const updatedRole = await roleService.addRole(input, token);
      setRoles((currentRoles) => {
        const exists = currentRoles.some((role) => role.id === updatedRole.id);
        return exists
          ? currentRoles.map((role) =>
              role.id === updatedRole.id ? updatedRole : role,
            )
          : [...currentRoles, updatedRole];
      });
      return true;
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Unable to add role.",
      );
      return false;
    }
  }

  async function removeEmployee(roleId: string): Promise<boolean> {
    setError(null);
    try {
      if (!isSignedIn) {
        throw new Error("Sign in to remove employees.");
      }
      const token = await getToken();
      if (!token) {
        throw new Error("Unable to authenticate your request.");
      }
      const updatedRole = await roleService.removeEmployee(roleId, token);
      setRoles((currentRoles) =>
        currentRoles.map((role) =>
          role.id === updatedRole.id ? updatedRole : role,
        ),
      );
      return true;
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Unable to remove employee.",
      );
      return false;
    }
  }

  return { roles, loading, error, addRole, removeEmployee };
}
