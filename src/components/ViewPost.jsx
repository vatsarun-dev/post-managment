export default function ViewPost({ post, onBack, onEdit, onDelete }) {
  if (!post) return null;

  return (
    <div className="mx-auto max-w-xl px-4 py-8">
      <button
        onClick={onBack}
        className="text-xs text-zinc-500 hover:text-white transition mb-6 flex items-center gap-1"
      >
        ← Back to posts
      </button>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-5">
          <div className="w-12 h-12 rounded-xl bg-zinc-800 flex items-center justify-center text-2xl">
            {post.emoji || "📝"}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => onEdit(post)}
              className="text-xs font-semibold text-violet-400 hover:text-violet-300 bg-violet-500/10 hover:bg-violet-500/20 px-4 py-1.5 rounded-full transition-colors"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(post.id)}
              className="text-xs font-semibold text-rose-400 hover:text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 px-4 py-1.5 rounded-full transition-colors"
            >
              Delete
            </button>
          </div>
        </div>

        <span className="text-[11px] text-zinc-600">{post.date}</span>
        <h2 className="text-xl font-bold text-white mt-1 mb-4 leading-tight">
          {post.title}
        </h2>
        <div className="h-px bg-zinc-800 mb-4" />
        <p className="text-sm text-zinc-400 leading-7">{post.content}</p>
      </div>
    </div>
  );
}
