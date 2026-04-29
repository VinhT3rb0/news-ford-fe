"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, FileText, Users, Settings, LogOut } from "lucide-react";

const navItems = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Posts", href: "/admin/posts", icon: FileText },
  { name: "Users", href: "/admin/users", icon: Users },
  { name: "Settings", href: "/admin/settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-black/10 bg-white pt-16 transition-transform sm:translate-x-0 dark:border-white/10 dark:bg-black">
      <div className="flex h-full flex-col overflow-y-auto px-3 py-4">
        <ul className="space-y-2 font-medium">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`group flex items-center rounded-lg p-2 transition-colors ${
                    isActive
                      ? "bg-black/5 text-black dark:bg-white/10 dark:text-white"
                      : "text-zinc-600 hover:bg-black/5 hover:text-black dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
                  }`}
                >
                  <item.icon className="h-5 w-5" />
                  <span className="ml-3">{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="mt-auto">
          <ul className="space-y-2 font-medium border-t border-black/10 dark:border-white/10 pt-4">
            <li>
              <Link
                href="/"
                className="group flex items-center rounded-lg p-2 text-zinc-600 transition-colors hover:bg-red-50 hover:text-red-600 dark:text-zinc-400 dark:hover:bg-red-900/20 dark:hover:text-red-500"
              >
                <LogOut className="h-5 w-5" />
                <span className="ml-3">Back to Website</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </aside>
  );
}
