import Link from "next/link";
import { Search, Bell, User } from "lucide-react";

export default function Header() {
  return (
    <nav className="fixed top-0 z-50 w-full border-b border-black/10 bg-white dark:border-white/10 dark:bg-black">
      <div className="px-3 py-3 lg:px-5 lg:pl-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center justify-start rtl:justify-end">
            <button
              data-drawer-target="logo-sidebar"
              data-drawer-toggle="logo-sidebar"
              aria-controls="logo-sidebar"
              type="button"
              className="inline-flex items-center rounded-lg p-2 text-sm text-zinc-500 hover:bg-black/5 focus:outline-none focus:ring-2 focus:ring-black/10 sm:hidden dark:text-zinc-400 dark:hover:bg-white/10 dark:focus:ring-white/10"
            >
              <span className="sr-only">Open sidebar</span>
              <svg
                className="h-6 w-6"
                aria-hidden="true"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  clipRule="evenodd"
                  fillRule="evenodd"
                  d="M2 4.75A.75.75 0 012.75 4h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 4.75zm0 10.5a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5h-7.5a.75.75 0 01-.75-.75zM2 10a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 10z"
                ></path>
              </svg>
            </button>
            <Link href="/admin" className="ms-2 flex md:me-24">
              <span className="self-center whitespace-nowrap text-xl font-bold sm:text-2xl">
                News<span className="text-red-600">Admin</span>
              </span>
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-3">
                <Search className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
              </div>
              <input
                type="text"
                className="block w-full rounded-lg border border-black/10 bg-black/5 p-2 ps-10 text-sm text-black focus:border-black/30 focus:ring-black/30 dark:border-white/10 dark:bg-white/5 dark:text-white dark:focus:border-white/30 dark:focus:ring-white/30"
                placeholder="Search..."
              />
            </div>
            <button className="relative rounded-full p-2 text-zinc-500 hover:bg-black/5 dark:text-zinc-400 dark:hover:bg-white/10">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500"></span>
            </button>
            <div className="flex items-center ms-3">
              <button
                type="button"
                className="flex rounded-full bg-zinc-800 text-sm focus:ring-4 focus:ring-black/10 dark:focus:ring-white/10"
              >
                <span className="sr-only">Open user menu</span>
                <div className="h-8 w-8 rounded-full bg-zinc-200 flex items-center justify-center text-zinc-600 dark:bg-zinc-700 dark:text-zinc-300">
                  <User className="h-5 w-5" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
