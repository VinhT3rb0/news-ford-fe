import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8 md:px-8">
      {/* Hero Section */}
      <section className="mb-16">
        <div className="group relative overflow-hidden rounded-3xl bg-black">
          <div className="relative aspect-[2/1] w-full lg:aspect-[21/9]">
            {/* We use a placeholder image URL for the stunning effect */}
            <Image
              src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=2070&auto=format&fit=crop"
              alt="Hero article"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
          </div>
          <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 lg:w-3/4">
            <div className="mb-4 flex items-center gap-3">
              <span className="rounded-full bg-red-600 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                Breaking
              </span>
              <span className="flex items-center gap-1 text-sm text-zinc-300">
                <Clock className="h-4 w-4" /> 2 hours ago
              </span>
            </div>
            <Link href="/post/hero">
              <h1 className="mb-4 text-3xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl hover:underline">
                The Future of Artificial Intelligence: What to Expect in 2027
              </h1>
            </Link>
            <p className="mb-6 hidden max-w-2xl text-lg text-zinc-300 md:block">
              As AI models continue to scale rapidly, we explore the potential breakthroughs that could redefine the global economy, healthcare, and our daily lives in the coming years.
            </p>
            <Link
              href="/post/hero"
              className="inline-flex items-center gap-2 font-semibold text-white transition-colors hover:text-red-400"
            >
              Read Full Story <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Grid Layout Section */}
      <section className="grid gap-8 lg:grid-cols-3">
        {/* Main Column */}
        <div className="lg:col-span-2">
          <div className="mb-6 flex items-center justify-between border-b border-black/10 pb-4 dark:border-white/10">
            <h2 className="text-2xl font-bold">Latest Headlines</h2>
            <Link href="/latest" className="text-sm font-medium hover:underline">
              View All
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {[
              {
                id: 1,
                title: "Global Markets Rally Amidst Unexpected Tech Boom",
                category: "Business",
                image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=2070&auto=format&fit=crop",
              },
              {
                id: 2,
                title: "New Sustainable Energy Policy Sweeps Across Europe",
                category: "World",
                image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=2070&auto=format&fit=crop",
              },
              {
                id: 3,
                title: "Next-Gen Quantum Computers Break New Records",
                category: "Technology",
                image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2070&auto=format&fit=crop",
              },
              {
                id: 4,
                title: "Electric Vehicles Dominate This Year's Auto Show",
                category: "Technology",
                image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=2072&auto=format&fit=crop",
              },
            ].map((post) => (
              <div key={post.id} className="group cursor-pointer">
                <div className="relative mb-4 aspect-video overflow-hidden rounded-2xl bg-zinc-200 dark:bg-zinc-800">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mb-2 text-xs font-bold uppercase tracking-wider text-red-600 dark:text-red-500">
                  {post.category}
                </div>
                <h3 className="text-xl font-semibold leading-tight tracking-tight transition-colors group-hover:text-red-600 dark:group-hover:text-red-400">
                  {post.title}
                </h3>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div>
          <div className="mb-6 border-b border-black/10 pb-4 dark:border-white/10">
            <h2 className="text-2xl font-bold text-red-600 dark:text-red-500">
              Trending
            </h2>
          </div>
          <div className="flex flex-col gap-6">
            {[
              "Why Remote Work is Actually Here to Stay for Good",
              "Top 10 Destinations for Sustainable Travel in 2026",
              "The Surprising Health Benefits of Daily Meditation",
              "Inside the New Space Race: Mars and Beyond",
              "How to Protect Your Privacy in a Hyper-Connected World",
            ].map((title, i) => (
              <div key={i} className="group flex items-start gap-4 cursor-pointer">
                <span className="text-3xl font-black text-black/20 dark:text-white/20 transition-colors group-hover:text-red-600 dark:group-hover:text-red-500">
                  0{i + 1}
                </span>
                <div>
                  <h4 className="font-semibold leading-snug group-hover:underline">
                    {title}
                  </h4>
                  <span className="mt-1 flex items-center gap-1 text-xs text-zinc-500">
                    <Clock className="h-3 w-3" /> {i + 1} hours ago
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl bg-zinc-100 p-6 dark:bg-zinc-900">
            <h3 className="mb-2 text-xl font-bold">Newsletter</h3>
            <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
              Get the latest news and updates delivered straight to your inbox.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Email address"
                className="w-full rounded-xl border border-black/10 bg-white px-4 py-2 text-sm outline-none focus:border-black/30 dark:border-white/10 dark:bg-black dark:focus:border-white/30"
              />
              <button className="rounded-xl bg-black px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-black/80 dark:bg-white dark:text-black dark:hover:bg-white/80">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
