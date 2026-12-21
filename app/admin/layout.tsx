
import AdminSidebar from "../../Src/components/adminsidebar";

export const instant = false;

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#181512] flex">
      <AdminSidebar />

      <main className="flex-1 min-w-0 min-h-screen bg-[#181512]">
        {children}
      </main>
    </div>
  );
}
