import { useState } from "react";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import PostEditor from "./components/PostEditor";
import Toast from "./components/Toast";
import ViewPost from "./components/ViewPost";

let nextId = 4;

const initialPosts = [
  {
    id: 1,
    title: "My first post",
    content: "This is my first post. I am learning React and it is fun!",
    date: "Mar 17",
    emoji: "🚀",
  },
  {
    id: 2,
    title: "What I learned today",
    content:
      "Today I learned about useState and how to manage data in React components.",
    date: "Mar 18",
    emoji: "💡",
  },
  {
    id: 3,
    title: "Weekend plans",
    content:
      "This weekend I want to build a small project and practice my coding skills.",
    date: "Mar 19",
    emoji: "🎯",
  },
];

const EMOJIS = ["🚀", "💡", "🎯", "📝", "🔥", "💻", "✨", "🌟"];

export default function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [page, setPage] = useState("home");
  const [selected, setSelected] = useState(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [msg, setMsg] = useState("");
  const [pickedEmoji, setPickedEmoji] = useState("🚀");

  function showMsg(text) {
    setMsg(text);
    setTimeout(() => setMsg(""), 2500);
  }

  function openCreate() {
    setTitle("");
    setContent("");
    setPickedEmoji("🚀");
    setPage("create");
  }

  function openView(post) {
    setSelected(post);
    setPage("view");
  }

  function openEdit(post) {
    setSelected(post);
    setTitle(post.title);
    setContent(post.content);
    setPickedEmoji(post.emoji || "🚀");
    setPage("edit");
  }

  function handleCreate() {
    if (!title.trim() || !content.trim())
      return alert("Please fill in both fields.");
    const newPost = {
      id: nextId++,
      title: title.trim(),
      content: content.trim(),
      emoji: pickedEmoji,
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
    };
    setPosts([newPost, ...posts]);
    showMsg("Post published 🎉");
    setPage("home");
  }

  function handleUpdate() {
    if (!title.trim() || !content.trim())
      return alert("Please fill in both fields.");
    setPosts(
      posts.map((p) =>
        p.id === selected.id
          ? {
              ...p,
              title: title.trim(),
              content: content.trim(),
              emoji: pickedEmoji,
            }
          : p,
      ),
    );
    showMsg("Changes saved ✓");
    setPage("home");
  }

  function handleDelete(id) {
    if (!window.confirm("Delete this post?")) return;
    setPosts(posts.filter((p) => p.id !== id));
    showMsg("Post deleted");
    setPage("home");
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Navbar onGoHome={() => setPage("home")} onCreate={openCreate} />
      <Toast message={msg} />

      {page === "home" && (
        <Home
          posts={posts}
          onOpenCreate={openCreate}
          onOpenView={openView}
          onOpenEdit={openEdit}
          onDelete={handleDelete}
        />
      )}

      {page === "view" && (
        <ViewPost
          post={selected}
          onBack={() => setPage("home")}
          onEdit={openEdit}
          onDelete={handleDelete}
        />
      )}

      {(page === "create" || page === "edit") && (
        <PostEditor
          mode={page}
          title={title}
          content={content}
          emojis={EMOJIS}
          pickedEmoji={pickedEmoji}
          onTitleChange={setTitle}
          onContentChange={setContent}
          onEmojiPick={setPickedEmoji}
          onSubmit={page === "create" ? handleCreate : handleUpdate}
          onCancel={() => setPage("home")}
          onBack={() => setPage("home")}
        />
      )}
    </div>
  );
}
