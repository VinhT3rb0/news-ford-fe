import Link from "next/link";
import { Search, Menu, UserCircle } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/10 bg-white/80 backdrop-blur-lg dark:border-white/10 dark:bg-black/80">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-8">
        <div className="flex items-center gap-6">
          <button className="rounded-full p-2 transition-colors hover:bg-black/5 dark:hover:bg-white/10 md:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Menu</span>
          </button>
          <Link
            href="/"
            className="flex items-center gap-2 text-2xl font-bold tracking-tighter"
          >
            <span className="bg-gradient-to-r from-red-600 to-rose-400 bg-clip-text text-transparent">
              THE
            </span>
            <span>NEWS</span>
          </Link>
          <nav className="hidden md:flex gap-6">
            {["World", "Technology", "Business", "Entertainment", "Sports"].map(
              (item) => (
                <Link
                  key={item}
                  href={`/category/${item.toLowerCase()}`}
                  className="text-sm font-medium text-zinc-600 transition-colors hover:text-black dark:text-zinc-400 dark:hover:text-white"
                >
                  {item}
                </Link>
              )
            )}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              placeholder="Search news..."
              className="h-10 w-64 rounded-full border border-black/10 bg-black/5 pl-10 pr-4 text-sm outline-none transition-all focus:border-black/20 focus:bg-white focus:ring-2 focus:ring-black/5 dark:border-white/10 dark:bg-white/5 dark:text-white dark:focus:border-white/20 dark:focus:bg-black dark:focus:ring-white/10"
            />
          </div>
          <button className="sm:hidden rounded-full p-2 transition-colors hover:bg-black/5 dark:hover:bg-white/10">
            <Search className="h-5 w-5" />
          </button>
          <Link
            href="/admin"
            className="flex items-center gap-2 rounded-full border border-black/10 px-4 py-2 text-sm font-medium transition-all hover:bg-black hover:text-white dark:border-white/20 dark:hover:bg-white dark:hover:text-black"
          >
            <UserCircle className="h-4 w-4" />
            <span className="hidden sm:inline">Sign In</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
