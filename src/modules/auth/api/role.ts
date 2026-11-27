import { RoleResponse } from "../types/role";

/**
 * Fetches the role and permissions for a given role ID.
 * Called from Server Components using native fetch for request isolation.
 *
 * @param roleId The ID of the role to fetch
 * @param token The JWT token to authenticate the request
 * @returns The role response data
 */
export async function getRoleByIdServer(roleId: string, token: string): Promise<RoleResponse> {
  const baseUrl = process.env.API_URL || "http://localhost:8080";

  const res = await fetch(`${baseUrl}/api/v1/roles/${roleId}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch role: ${res.status} ${res.statusText}`);
  }

  return res.json();
}
