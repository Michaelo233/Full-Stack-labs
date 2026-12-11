import { Show, useUser } from "@clerk/react";
import styles from "../Features.module.css";
import { AddRoleForm } from "./AddRoleForm";
import { useOrganizationRoles } from "../../../hooks/useOrganizationRoles";
import { SignInPrompt } from "../../auth/SignInPrompt";

export function Organization() {
    const { roles, loading, error, addRole, removeEmployee } = useOrganizationRoles();
    const { user } = useUser();
    const isAdmin =
        user?.primaryEmailAddress?.emailAddress.toLowerCase() === "oobikwere@rrc.ca";

    return(<>
        <section>
            <h1>Leadership and Management</h1>
            {loading && <p>Loading roles...</p>}
            <table className={styles.table}>
                <tbody>
                {roles.map(r => {
                    return(
                    <tr key={r.id}>
                        <td className={styles.roleName}>
                            {r.title}
                        </td>
                        <td>
                            {r.employee?.firstName} {r.employee?.lastName}
                        </td>
                        <td className={styles.removeCell}>
                            {isAdmin && r.employee && <button
                                type="button"
                                className={styles.removeButton}
                                aria-label={`Remove ${r.employee.firstName} ${r.employee.lastName} from ${r.title}`}
                                onClick={() => void removeEmployee(r.id)}
                            >
                                ×
                            </button>}
                        </td>
                    </tr>
                )}
            )}
            </tbody>
            </table>
        </section>
        <Show when="signed-in">
            <AddRoleForm loading={loading} error={error} onSubmit={addRole} />
        </Show>
        <Show when="signed-out">
            <SignInPrompt action="add or assign roles" />
        </Show>
    </>);

}