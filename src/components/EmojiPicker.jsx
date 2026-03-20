export default function EmojiPicker({ emojis, pickedEmoji, onPick }) {
  return (
    <div className="mb-5">
      <label className="text-[11px] uppercase tracking-widest text-zinc-500 font-semibold block mb-2">
        Pick an icon
      </label>
      <div className="flex gap-2 flex-wrap">
        {emojis.map((emoji) => (
          <button
            key={emoji}
            onClick={() => onPick(emoji)}
            className={`w-10 h-10 rounded-xl text-lg flex items-center justify-center transition-all ${
              pickedEmoji === emoji
                ? "bg-violet-600 scale-110 shadow-lg shadow-violet-500/30"
                : "bg-zinc-800 hover:bg-zinc-700"
            }`}
          >
            {emoji}
          </button>
        ))}
      </div>
    </div>
  );
}
