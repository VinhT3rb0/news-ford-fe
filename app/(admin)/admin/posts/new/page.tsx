import Link from "next/link";
import { ArrowLeft, Image as ImageIcon, Save, Send } from "lucide-react";

export default function NewPost() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            href="/admin/posts"
            className="rounded-full p-2 hover:bg-black/5 dark:hover:bg-white/10"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <h1 className="text-2xl font-bold tracking-tight">Create New Post</h1>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 rounded-lg border border-black/10 bg-white px-4 py-2 text-sm font-medium transition-colors hover:bg-black/5 dark:border-white/10 dark:bg-black dark:hover:bg-white/10">
            <Save className="h-4 w-4" /> Save Draft
          </button>
          <button className="flex items-center gap-2 rounded-lg bg-black px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-black/80 dark:bg-white dark:text-black dark:hover:bg-white/80">
            <Send className="h-4 w-4" /> Publish Post
          </button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="space-y-6 md:col-span-2">
          {/* Main Content Area */}
          <div className="rounded-xl border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-zinc-900/50">
            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium">Post Title</label>
                <input
                  type="text"
                  placeholder="Enter a captivating title..."
                  className="w-full rounded-lg border border-black/10 bg-black/5 p-3 text-lg font-semibold focus:border-black/30 focus:outline-none focus:ring-1 focus:ring-black/30 dark:border-white/10 dark:bg-white/5 dark:focus:border-white/30 dark:focus:ring-white/30"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">Excerpt (Short Description)</label>
                <textarea
                  rows={3}
                  placeholder="Briefly describe what this article is about..."
                  className="w-full rounded-lg border border-black/10 bg-black/5 p-3 text-sm focus:border-black/30 focus:outline-none focus:ring-1 focus:ring-black/30 dark:border-white/10 dark:bg-white/5 dark:focus:border-white/30 dark:focus:ring-white/30"
                ></textarea>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">Content</label>
                <div className="min-h-[400px] rounded-lg border border-black/10 bg-black/5 p-4 dark:border-white/10 dark:bg-white/5">
                  <div className="mb-4 flex gap-2 border-b border-black/10 pb-4 dark:border-white/10">
                    <button className="rounded px-2 py-1 text-sm font-bold hover:bg-black/10 dark:hover:bg-white/10">B</button>
                    <button className="rounded px-2 py-1 text-sm italic hover:bg-black/10 dark:hover:bg-white/10">I</button>
                    <button className="rounded px-2 py-1 text-sm underline hover:bg-black/10 dark:hover:bg-white/10">U</button>
                    <div className="w-px bg-black/10 dark:bg-white/10"></div>
                    <button className="rounded px-2 py-1 text-sm hover:bg-black/10 dark:hover:bg-white/10">H1</button>
                    <button className="rounded px-2 py-1 text-sm hover:bg-black/10 dark:hover:bg-white/10">H2</button>
                    <div className="w-px bg-black/10 dark:bg-white/10"></div>
                    <button className="rounded px-2 py-1 text-sm hover:bg-black/10 dark:hover:bg-white/10">Link</button>
                  </div>
                  <textarea
                    className="h-[300px] w-full resize-none bg-transparent outline-none"
                    placeholder="Write your amazing article here..."
                  ></textarea>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {/* Sidebar Settings */}
          <div className="rounded-xl border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-zinc-900/50">
            <h3 className="mb-4 font-semibold">Post Settings</h3>
            
            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium">Category</label>
                <select className="w-full rounded-lg border border-black/10 bg-black/5 p-2 text-sm focus:outline-none dark:border-white/10 dark:bg-white/5">
                  <option>Select category...</option>
                  <option>World</option>
                  <option>Technology</option>
                  <option>Business</option>
                  <option>Entertainment</option>
                  <option>Sports</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">Tags</label>
                <input
                  type="text"
                  placeholder="e.g. AI, Future, Tech..."
                  className="w-full rounded-lg border border-black/10 bg-black/5 p-2 text-sm focus:outline-none dark:border-white/10 dark:bg-white/5"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">Author</label>
                <select className="w-full rounded-lg border border-black/10 bg-black/5 p-2 text-sm focus:outline-none dark:border-white/10 dark:bg-white/5">
                  <option>Current User</option>
                  <option>Sarah Jenkins</option>
                  <option>Michael Chen</option>
                </select>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-zinc-900/50">
            <h3 className="mb-4 font-semibold">Featured Image</h3>
            <div className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-black/20 bg-black/5 py-12 transition-colors hover:bg-black/10 dark:border-white/20 dark:bg-white/5 dark:hover:bg-white/10">
              <ImageIcon className="mb-2 h-8 w-8 text-zinc-400" />
              <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                Click to upload image
              </span>
              <span className="mt-1 text-xs text-zinc-400 dark:text-zinc-500">
                SVG, PNG, JPG or GIF (max. 5MB)
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
