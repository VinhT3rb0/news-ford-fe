import Link from "next/link";
import { Globe, Hash, Mail, Rss } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-black/10 bg-white dark:border-white/10 dark:bg-black">
      <div className="container mx-auto px-4 py-12 md:px-8">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="flex items-center gap-2 text-2xl font-bold tracking-tighter"
            >
              <span className="bg-gradient-to-r from-red-600 to-rose-400 bg-clip-text text-transparent">
                THE
              </span>
              <span>NEWS</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-zinc-600 dark:text-zinc-400">
              Delivering the most impactful stories from around the globe. Stay
              informed with real-time updates and deep analysis on the topics
              that matter to you.
            </p>
            <div className="mt-6 flex gap-4">
              {[Globe, Hash, Mail, Rss].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="rounded-full bg-black/5 p-2 text-zinc-600 transition-colors hover:bg-black hover:text-white dark:bg-white/5 dark:text-zinc-400 dark:hover:bg-white dark:hover:text-black"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="mb-4 font-semibold">Categories</h3>
            <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
              {["World", "Technology", "Business", "Entertainment", "Sports"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      href={`/category/${item.toLowerCase()}`}
                      className="transition-colors hover:text-black dark:hover:text-white"
                    >
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-semibold">Company</h3>
            <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
              {["About Us", "Careers", "Press", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item.toLowerCase().replace(" ", "-")}`}
                    className="transition-colors hover:text-black dark:hover:text-white"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-semibold">Legal</h3>
            <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
              {["Terms of Service", "Privacy Policy", "Cookie Policy", "Accessibility"].map((item) => (
                <li key={item}>
                  <Link
                    href={`/legal`}
                    className="transition-colors hover:text-black dark:hover:text-white"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between border-t border-black/10 pt-8 sm:flex-row dark:border-white/10">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            &copy; {new Date().getFullYear()} The News Network. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
