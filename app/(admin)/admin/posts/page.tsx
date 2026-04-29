import Link from "next/link";
import { Plus, Search, MoreVertical, Edit, Trash2, Eye } from "lucide-react";

export default function PostsList() {
  const posts = [
    {
      id: 1,
      title: "Global Markets Rally Amidst Unexpected Tech Boom",
      category: "Business",
      status: "Published",
      date: "Oct 24, 2026",
      views: "12.5k",
    },
    {
      id: 2,
      title: "New Sustainable Energy Policy Sweeps Across Europe",
      category: "World",
      status: "Draft",
      date: "Oct 23, 2026",
      views: "-",
    },
    {
      id: 3,
      title: "Next-Gen Quantum Computers Break New Records",
      category: "Technology",
      status: "Published",
      date: "Oct 22, 2026",
      views: "45.2k",
    },
    {
      id: 4,
      title: "Electric Vehicles Dominate This Year's Auto Show",
      category: "Technology",
      status: "Published",
      date: "Oct 21, 2026",
      views: "8.9k",
    },
    {
      id: 5,
      title: "The Future of Remote Work: What to Expect in 2027",
      category: "Business",
      status: "Archived",
      date: "Oct 20, 2026",
      views: "102k",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Posts</h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Manage your articles, news, and publications here.
          </p>
        </div>
        <Link
          href="/admin/posts/new"
          className="inline-flex items-center gap-2 rounded-lg bg-black px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-black/80 dark:bg-white dark:text-black dark:hover:bg-white/80"
        >
          <Plus className="h-4 w-4" /> Add New Post
        </Link>
      </div>

      <div className="rounded-xl border border-black/10 bg-white shadow-sm dark:border-white/10 dark:bg-zinc-900/50">
        <div className="flex items-center justify-between border-b border-black/10 p-4 dark:border-white/10">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              placeholder="Search posts..."
              className="w-full rounded-lg border border-black/10 bg-black/5 py-2 pl-9 pr-4 text-sm focus:border-black/30 focus:outline-none focus:ring-1 focus:ring-black/30 dark:border-white/10 dark:bg-white/5 dark:focus:border-white/30 dark:focus:ring-white/30"
            />
          </div>
          <div className="flex items-center gap-2">
            <select className="rounded-lg border border-black/10 bg-white py-2 pl-3 pr-8 text-sm focus:outline-none dark:border-white/10 dark:bg-black">
              <option>All Categories</option>
              <option>Business</option>
              <option>Technology</option>
              <option>World</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-zinc-600 dark:text-zinc-400">
            <thead className="bg-black/5 text-xs uppercase text-zinc-700 dark:bg-white/5 dark:text-zinc-300">
              <tr>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Views</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr
                  key={post.id}
                  className="border-b border-black/5 hover:bg-black/5 dark:border-white/5 dark:hover:bg-white/5"
                >
                  <td className="px-4 py-4 font-medium text-black dark:text-white">
                    {post.title}
                  </td>
                  <td className="px-4 py-4">{post.category}</td>
                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        post.status === "Published"
                          ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                          : post.status === "Draft"
                          ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400"
                          : "bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-400"
                      }`}
                    >
                      {post.status}
                    </span>
                  </td>
                  <td className="px-4 py-4">{post.date}</td>
                  <td className="px-4 py-4">{post.views}</td>
                  <td className="px-4 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="rounded p-1 hover:bg-black/10 hover:text-black dark:hover:bg-white/10 dark:hover:text-white">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="rounded p-1 hover:bg-black/10 hover:text-black dark:hover:bg-white/10 dark:hover:text-white">
                        <Edit className="h-4 w-4" />
                      </button>
                      <button className="rounded p-1 text-red-600 hover:bg-red-50 dark:text-red-500 dark:hover:bg-red-900/20">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="flex items-center justify-between border-t border-black/10 p-4 dark:border-white/10">
          <span className="text-sm text-zinc-500">Showing 1 to 5 of 42 entries</span>
          <div className="flex gap-1">
            <button className="rounded border border-black/10 px-3 py-1 text-sm hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10">Previous</button>
            <button className="rounded bg-black px-3 py-1 text-sm text-white dark:bg-white dark:text-black">1</button>
            <button className="rounded border border-black/10 px-3 py-1 text-sm hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10">2</button>
            <button className="rounded border border-black/10 px-3 py-1 text-sm hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10">3</button>
            <button className="rounded border border-black/10 px-3 py-1 text-sm hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
