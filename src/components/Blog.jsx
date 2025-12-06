export default function Blog({
  blog,
  deleteBlog,
  handleEdit,
}) {
  return (
    <div className="w-full max-w-lg bg-white shadow-md rounded-xl p-5 mb-5 border">
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-gray-800">{blog.title}</h2>
        <span className="text-sm text-gray-400">{blog.date}</span>
        <p className="mt-2 text-gray-600">{blog.content}</p>
        <p className="text-sm text-gray-500 mt-1">By {blog.author}</p>
      </div>

      <div className="flex justify-end gap-3">
        <button
          onClick={() => handleEdit(blog)}
          className="px-3 py-1.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
        >
          Edit
        </button>

        <button
          onClick={() => deleteBlog(blog.id)}
          className="px-3 py-1.5 rounded-lg bg-red-600 text-white hover:bg-red-700"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
