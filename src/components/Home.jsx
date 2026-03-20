import EmptyState from "./EmptyState";
import PostCard from "./PostCard";

export default function Home({
  posts,
  onOpenCreate,
  onOpenView,
  onOpenEdit,
  onDelete,
}) {
  return (
    <div className="mx-auto max-w-xl px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-white">
          All Posts
        </h1>
        <p className="text-zinc-500 text-sm mt-1">
          {posts.length} {posts.length === 1 ? "post" : "posts"} written
        </p>
      </div>

      {posts.length === 0 && <EmptyState onCreate={onOpenCreate} />}

      <div className="flex flex-col gap-4">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onOpenView={onOpenView}
            onEdit={onOpenEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
}
