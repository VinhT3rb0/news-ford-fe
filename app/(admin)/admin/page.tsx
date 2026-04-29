import { Eye, FileText, Users, TrendingUp } from "lucide-react";

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard Overview</h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Welcome back! Here's what's happening with your news site today.
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <select className="rounded-lg border border-black/10 bg-white px-3 py-2 text-sm focus:border-black/30 dark:border-white/10 dark:bg-black dark:focus:border-white/30">
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>This month</option>
            <option>This year</option>
          </select>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { title: "Total Views", value: "2.4M", change: "+14%", icon: Eye, positive: true },
          { title: "Published Posts", value: "142", change: "+5", icon: FileText, positive: true },
          { title: "Active Readers", value: "84K", change: "+2%", icon: Users, positive: true },
          { title: "Engagement Rate", value: "6.8%", change: "-1%", icon: TrendingUp, positive: false },
        ].map((stat, i) => (
          <div key={i} className="rounded-xl border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-zinc-900/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{stat.title}</p>
                <p className="mt-2 text-3xl font-bold tracking-tight">{stat.value}</p>
              </div>
              <div className={`rounded-full p-3 ${stat.positive ? "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400" : "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"}`}>
                <stat.icon className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <span className={`text-sm font-medium ${stat.positive ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>
                {stat.change}
              </span>
              <span className="text-sm text-zinc-500 dark:text-zinc-400">vs last period</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-zinc-900/50">
          <h2 className="mb-4 text-lg font-semibold">Recent Posts</h2>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-4 border-b border-black/5 pb-4 last:border-0 last:pb-0 dark:border-white/5">
                <div className="h-12 w-16 rounded bg-zinc-200 dark:bg-zinc-800"></div>
                <div className="flex-1">
                  <h3 className="font-medium line-clamp-1 hover:underline cursor-pointer">
                    Global Markets Rally Amidst Unexpected Tech Boom
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                    <span>Business</span>
                    <span>•</span>
                    <span>2 hours ago</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium">12.5k</div>
                  <div className="text-xs text-zinc-500">views</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-zinc-900/50">
          <h2 className="mb-4 text-lg font-semibold">Top Performing Authors</h2>
          <div className="space-y-4">
            {[
              { name: "Sarah Jenkins", role: "Tech Editor", views: "450K" },
              { name: "Michael Chen", role: "World News", views: "320K" },
              { name: "Elena Rodriguez", role: "Business Analyst", views: "280K" },
            ].map((author, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-full bg-zinc-200 flex items-center justify-center font-bold text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
                  {author.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <h3 className="font-medium">{author.name}</h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">{author.role}</p>
                </div>
                <div className="font-semibold">{author.views}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
