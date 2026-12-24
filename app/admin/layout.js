import { redirect } from "next/navigation";
import AdminNav from "@/components/admin/AdminNav";
import { getAdminSession } from "@/lib/require-admin";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function ProtectedAdminLayout({ children }) {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <AdminNav email={session.user.email} />
      {children}
    </div>
  );
}