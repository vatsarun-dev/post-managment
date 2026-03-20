export default function PostCard({ post, onOpenView, onEdit, onDelete }) {
  return (
    <div
      onClick={() => onOpenView(post)}
      className="cursor-pointer bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 rounded-2xl p-5 transition-all group"
    >
      <div className="flex items-start gap-4">
        <div className="w-11 h-11 rounded-xl bg-zinc-800 group-hover:bg-zinc-700 flex items-center justify-center text-xl shrink-0 transition-colors">
          {post.emoji || "📝"}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-sm text-white leading-snug">
              {post.title}
            </h3>
            <span className="text-[11px] text-zinc-600 shrink-0 mt-0.5">
              {post.date}
            </span>
          </div>
          <p className="text-xs text-zinc-500 mt-1.5 leading-relaxed line-clamp-2">
            {post.content}
          </p>

          <div className="flex gap-2 mt-3" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => onEdit(post)}
              className="text-[11px] font-medium text-violet-400 hover:text-violet-300 bg-violet-500/10 hover:bg-violet-500/20 px-3 py-1 rounded-full transition-colors"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(post.id)}
              className="text-[11px] font-medium text-rose-400 hover:text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 px-3 py-1 rounded-full transition-colors"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
