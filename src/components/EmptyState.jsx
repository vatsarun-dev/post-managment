export default function EmptyState({ onCreate }) {
  return (
    <div className="text-center py-20 text-zinc-600">
      <div className="text-5xl mb-4">📭</div>
      <p className="font-semibold text-zinc-400">No posts yet</p>
      <p className="text-sm mt-1 mb-5">Start writing something great</p>
      <button
        onClick={onCreate}
        className="bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
      >
        Write your first post
      </button>
    </div>
  );
}
