export default function Navbar({ onGoHome, onCreate }) {
  return (
    <nav className="sticky top-0 z-30 bg-zinc-950 border-b border-zinc-800">
      <div className="mx-auto max-w-xl px-4 h-14 flex items-center justify-between">
        <button
          onClick={onGoHome}
          className="text-base font-bold tracking-tight text-white flex items-center gap-2"
        >
          <span className="text-violet-400 text-lg">✦</span> My Blog
        </button>
        <button
          onClick={onCreate}
          className="bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold px-4 py-2 rounded-full transition-colors"
        >
          + Write Post
        </button>
      </div>
    </nav>
  );
}
