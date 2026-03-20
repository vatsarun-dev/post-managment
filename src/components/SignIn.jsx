import React, { useMemo, useState } from "react";
import { useForm } from "react-hook-form";

const initialPosts = [
  {
    id: 1,
    user: "ajay",
    caption: "Hello world! This is my first post",
    image:
      "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=900&q=80",
    likes: 3,
  },
  {
    id: 2,
    user: "neha",
    caption: "Sunset at the beach #vacation",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
    likes: 17,
  },
];

const SignIn = () => {
  const [posts, setPosts] = useState(initialPosts);
  const [editId, setEditId] = useState(null);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      user: "",
      caption: "",
      image: "",
    },
  });

  const sortedPosts = useMemo(
    () => [...posts].sort((a, b) => b.id - a.id),
    [posts],
  );

  const onSubmit = (data) => {
    const user = data.user.trim();
    const caption = data.caption.trim();
    const image = data.image.trim();
    if (!user || !caption) return;
    if (editId !== null) {
      setPosts((prev) =>
        prev.map((p) =>
          p.id === editId ? { ...p, user, caption, image } : p,
        ),
      );
      setEditId(null);
    } else {
      const next = {
        id: Date.now(),
        user,
        caption,
        image:
          image ||
          "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
        likes: Math.floor(Math.random() * 20) + 1,
      };
      setPosts((prev) => [next, ...prev]);
    }
    reset({ user: "", caption: "", image: "" });
  };

  const onEdit = (post) => {
    setValue("user", post.user);
    setValue("caption", post.caption);
    setValue("image", post.image);
    setEditId(post.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onDelete = (id) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
    if (editId === id) {
      setEditId(null);
      reset({ user: "", caption: "", image: "" });
    }
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-4 px-2 md:px-0">
      <header className="sticky top-0 z-20 bg-slate-950/95 border-b border-slate-800 py-2 backdrop-blur-md">
        <div className="flex items-center justify-between px-3 md:px-0">
          <div className="flex items-center gap-2">
            <span className="text-2xl">✍️</span>
            <span className="text-xl font-black tracking-[0.25em] text-white">
              POSTS
            </span>
          </div>
          <div className="flex items-center gap-3 text-white text-sm">
            <button className="rounded-full border border-slate-600 px-2 py-0.5">
              Home
            </button>
            <button className="rounded-full border border-slate-600 px-2 py-0.5">
              My Posts
            </button>
          </div>
        </div>
      </header>

      <section className="rounded-2xl bg-slate-900/80 border border-slate-800 p-3 text-slate-100 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h2 className="text-lg font-semibold tracking-wide">
            {editId ? "Edit Post" : "Create Post"}
          </h2>
          <span className="text-xs text-slate-300">{posts.length} posts</span>
        </div>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-1 gap-2 md:grid-cols-3"
        >
          <input
            {...register("user", { required: true })}
            placeholder="Username"
            className="rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-100 focus:border-slate-400 outline-none"
          />
          <input
            {...register("image")}
            placeholder="Image URL (optional)"
            className="rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-100 focus:border-slate-400 outline-none"
          />
          <input
            {...register("caption", { required: true })}
            placeholder="Write a caption..."
            className="rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-100 focus:border-slate-400 outline-none md:col-span-3"
          />
          {errors.user && (
            <p className="text-xs text-rose-300 md:col-span-3">
              Username is required.
            </p>
          )}
          {errors.caption && (
            <p className="text-xs text-rose-300 md:col-span-3">
              Caption is required.
            </p>
          )}
          <div className="flex gap-2 justify-end md:col-span-3">
            {editId && (
              <button
                type="button"
                onClick={() => {
                  setEditId(null);
                  reset({ user: "", caption: "", image: "" });
                }}
                className="rounded-lg border border-slate-600 px-3 py-2 text-xs text-slate-200 hover:bg-slate-700"
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              className="rounded-lg bg-gradient-to-r from-fuchsia-600 to-violet-500 px-3 py-2 text-xs font-semibold text-white hover:from-fuchsia-500 hover:to-violet-400"
            >
              {editId ? "Update" : "Post"}
            </button>
          </div>
        </form>
      </section>

      <section className="rounded-2xl bg-slate-900/80 border border-slate-800 p-3 text-slate-100 shadow-lg">
        <div className="mb-2 flex items-center justify-between">
          <div>
            <h3 className="text-sm uppercase text-slate-300 tracking-wide">
              Quick Actions
            </h3>
            <p className="text-xs text-slate-400">
              Create, edit, and delete posts quickly.
            </p>
          </div>
          <button
            onClick={() => reset({ user: "", caption: "", image: "" })}
            className="rounded-md border border-slate-600 px-2 py-1 text-xs text-slate-200 hover:bg-slate-700"
          >
            Clear Form
          </button>
        </div>
      </section>

      <section className="space-y-4">
        {sortedPosts.length === 0 ? (
          <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4 text-center text-slate-300">
            No posts yet. Create your first post.
          </div>
        ) : (
          sortedPosts.map((post) => (
            <article
              key={post.id}
              className="rounded-2xl bg-slate-900/90 border border-slate-700 shadow-lg"
            >
              <div className="flex items-center justify-between gap-2 p-3">
                <div className="flex items-center gap-2">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-300 flex items-center justify-center text-xs font-semibold text-slate-900">
                    {post.user[0].toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {post.user}
                    </p>
                    <p className="text-xs text-slate-400">
                      {new Date(post.id).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <button className="text-white text-xl">⋯</button>
              </div>
              <div className="bg-black">
                <img
                  src={post.image}
                  alt={post.caption}
                  className="h-64 w-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80";
                  }}
                />
              </div>
              <div className="p-3">
                <div className="flex items-center gap-3 text-xl text-white">
                  <button>🤍</button>
                  <button>💬</button>
                  <button>✈️</button>
                  <div className="ml-auto">🔖</div>
                </div>
                <div className="mt-2 text-sm text-slate-200">
                  ❤️ {post.likes} likes
                </div>
                <p className="mt-1 text-sm">
                  <span className="font-semibold text-white">{post.user}</span>{" "}
                  <span className="text-slate-200">{post.caption}</span>
                </p>
                <div className="mt-2 flex gap-2">
                  <button
                    onClick={() => onEdit(post)}
                    className="rounded-lg border border-sky-500 px-2 py-1 text-xs text-sky-200 hover:bg-sky-500/20"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(post.id)}
                    className="rounded-lg border border-rose-500 px-2 py-1 text-xs text-rose-200 hover:bg-rose-500/20"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))
        )}
      </section>
    </div>
  );
};

export default SignIn;
