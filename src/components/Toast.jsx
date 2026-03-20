export default function Toast({ message }) {
  if (!message) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-zinc-800 border border-zinc-700 text-white text-xs font-medium px-5 py-2.5 rounded-full shadow-xl whitespace-nowrap">
      {message}
    </div>
  );
}
