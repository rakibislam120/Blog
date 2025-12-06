import { useState } from "react";
import Blog from "./components/Blog";


export default function App() {
  const [blogs, setBlogs] = useState([
    {
      id: 1,
      title: "Blog 1",
      content: "This is the content of blog 1",
      author: "Author 1",
      date: "05-12-2025",
    },
    {
      id: 2,
      title: "Blog 2",
      content: "This is the content of blog 2",
      author: "Author 2",
      date: "05-12-2025",
    },
    {
      id: 3,
      title: "Blog 3",
      content: "This is the content of blog 3",
      author: "Author 3",
      date: "05-12-2025",
    },
  ]);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("");

  const [isEditing, setIsEditing] = useState(false);
  const [editBlog, setEditBlog] = useState(null);

  const deleteBlog = (id) => {
    setBlogs(blogs.filter((item) => item.id !== id));
  };

  const addBlog = (e) => {
    e.preventDefault();
    setBlogs([
      ...blogs,
      {
        id: blogs.length + 1,
        title,
        content,
        author,
        date: new Date().toISOString().slice(0, 10),
      },
    ]);
    setTitle("");
    setContent("");
    setAuthor("");
  };

  const handleEdit = (blog) => {
    setEditBlog(blog);
    setIsEditing(true);
  };

  const handleUpdate = (e) => {
    e.preventDefault();

    setBlogs(
      blogs.map((b) => (b.id === editBlog.id ? editBlog : b))
    );

    setIsEditing(false);
    setEditBlog(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-8 px-4">
      <h1 className="text-3xl font-extrabold mb-6 tracking-wide">Blog </h1>

      <div className="w-full max-w-lg bg-white rounded-2xl shadow-md p-6 mb-8 border border-gray-200">
        <form onSubmit={addBlog} className="flex flex-col gap-4">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            type="text"
            placeholder="Blog Title"
            className="px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-violet-400"
          />

          <input
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            type="text"
            placeholder="Author Name"
            className="px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-violet-400"
          />

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your blog..."
            className="px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-violet-400"
          />

          <button
            type="submit"
            className="bg-violet-600 text-white py-2 rounded-lg hover:bg-violet-700 transition"
          >
            Add Blog
          </button>
        </form>
      </div>

     
      <div className="w-full max-w-lg">
        {blogs.length === 0 ? (
          <p className="text-gray-500 text-center">No blogs available</p>
        ) : (
          blogs.map((item) => (
            <Blog
              key={item.id}
              blog={item}
              deleteBlog={deleteBlog}
              handleEdit={handleEdit}
            />
          ))
        )}
      </div>

    
      {isEditing && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center px-4">
          <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md border border-gray-200">
            <h2 className="text-xl font-bold mb-4">Edit Blog</h2>

            <form onSubmit={handleUpdate} className="flex flex-col gap-4">
              <input
                type="text"
                value={editBlog.title}
                onChange={(e) =>
                  setEditBlog({ ...editBlog, title: e.target.value })
                }
                className="px-4 py-2 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-violet-400"
              />

              <input
                type="text"
                value={editBlog.author}
                onChange={(e) =>
                  setEditBlog({ ...editBlog, author: e.target.value })
                }
                className="px-4 py-2 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-violet-400"
              />

              <textarea
                value={editBlog.content}
                onChange={(e) =>
                  setEditBlog({ ...editBlog, content: e.target.value })
                }
                className="px-4 py-2 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-violet-400"
              />

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-4 py-2 bg-violet-600 text-white rounded-lg hover:bg-violet-700"
                >
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
