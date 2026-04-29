import Header from "@/components/admin/Header";
import Sidebar from "@/components/admin/Sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-zinc-50 dark:bg-zinc-950 min-h-screen text-black dark:text-white">
      <Header />
      <Sidebar />
      <div className="p-4 sm:ml-64 pt-20">
        {children}
      </div>
    </div>
  );
}
