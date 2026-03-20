import EmojiPicker from "./EmojiPicker";

export default function PostEditor({
  mode,
  title,
  content,
  emojis,
  pickedEmoji,
  onTitleChange,
  onContentChange,
  onEmojiPick,
  onSubmit,
  onCancel,
  onBack,
}) {
  const isCreate = mode === "create";

  return (
    <div className="mx-auto max-w-xl px-4 py-8">
      <button
        onClick={onBack}
        className="text-xs text-zinc-500 hover:text-white transition mb-6 flex items-center gap-1"
      >
        ← Back to posts
      </button>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
        <h2 className="text-lg font-bold text-white mb-6">
          {isCreate ? "✍️  Write a new post" : "✏️  Edit post"}
        </h2>

        <EmojiPicker
          emojis={emojis}
          pickedEmoji={pickedEmoji}
          onPick={onEmojiPick}
        />

        <div className="mb-4">
          <label className="text-[11px] uppercase tracking-widest text-zinc-500 font-semibold block mb-2">
            Title
          </label>
          <input
            value={title}
            onChange={(e) => onTitleChange(e.target.value)}
            placeholder="Give your post a title..."
            className="w-full bg-zinc-800 border border-zinc-700 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition"
          />
        </div>

        <div className="mb-6">
          <label className="text-[11px] uppercase tracking-widest text-zinc-500 font-semibold block mb-2">
            Content
          </label>
          <textarea
            value={content}
            onChange={(e) => onContentChange(e.target.value)}
            placeholder="Write your thoughts here..."
            rows={6}
            className="w-full bg-zinc-800 border border-zinc-700 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition resize-none leading-relaxed"
          />
        </div>

        <div className="flex gap-3">
          <button
            onClick={onSubmit}
            className="bg-violet-600 hover:bg-violet-500 text-white text-sm font-bold px-6 py-2.5 rounded-full transition-colors shadow-lg shadow-violet-500/20"
          >
            {isCreate ? "Publish Post" : "Save Changes"}
          </button>
          <button
            onClick={onCancel}
            className="text-sm text-zinc-400 hover:text-white border border-zinc-700 hover:border-zinc-600 px-5 py-2.5 rounded-full transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
