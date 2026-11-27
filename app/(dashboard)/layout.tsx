import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getRoleByIdServer } from "@/modules/auth/api/role";
import { DashboardLayout } from "@/modules/core/layouts/DashboardLayout";
import { ModuleGroup } from "@/modules/auth/types/role";

export default async function DashboardRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  const roleId = cookieStore.get("role_id")?.value;
  const username = cookieStore.get("username")?.value || "User";

  // Guard: Jika tidak ada token atau roleId, arahkan ke login
  if (!token || !roleId) {
    redirect("/login");
  }

  let moduleGroups: ModuleGroup[] = [];
  let roleName = "OPERATOR";

  try {
    const roleResponse = await getRoleByIdServer(roleId, token);
    if (roleResponse.data) {
      moduleGroups = roleResponse.data.module_group || [];
      roleName = roleResponse.data.name || "OPERATOR";
    }
  } catch (error: unknown) {
    console.error("DashboardLayout: Error retrieving role from Rust API:", error);
    // Jika respons 401 Unauthorized (token invalid / expired), alihkan ke login
    if (error instanceof Error && error.message.includes("401")) {
      redirect("/login");
    }
    // Tetap render layout dengan menu kosong agar tidak white-screen crash untuk transient network error
  }

  return (
    <DashboardLayout
      moduleGroups={moduleGroups}
      user={{ username, roleName }}
    >
      {children}
    </DashboardLayout>
  );
}
