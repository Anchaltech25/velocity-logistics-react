import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const BlogSection = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/blogs")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setBlogs(data.data);
        }
      })
      .catch((err) => console.error("Error fetching blogs:", err));
  }, []);

  return (
    <section id="blogs" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 text-center">
        {/* Section Heading */}
        <h2 className="text-3xl font-bold text-gray-800 mb-3">Latest Blogs</h2>
        <p className="text-gray-600 text-base mb-12 max-w-2xl mx-auto">
          Explore insights, company updates, and transport industry trends from
          our experts.
        </p>

        {/* Blog Cards */}
        {blogs.length === 0 ? (
          <p className="text-center text-gray-500">No blogs available.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <div
                key={blog.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all overflow-hidden"
              >
                {/* Show first image from images array or placeholder */}
                {blog.images && blog.images.length > 0 ? (
                  <img
                    src={blog.images[0]}
                    alt={blog.title}
                    className="w-full h-48 object-cover"
                  />
                ) : (
                  <img
                    src="/placeholder-blog.png"
                    alt={blog.title}
                    className="w-full h-48 object-cover"
                  />
                )}

                <div className="p-6 text-left">
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">
                    {blog.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3">
                    By <span className="font-medium">{blog.author}</span> •{" "}
                    {new Date(blog.created_at).toLocaleDateString()}
                  </p>
                  {/* Rich text preview */}
                  <p
                    className="text-gray-700 text-sm leading-relaxed mb-4"
                    dangerouslySetInnerHTML={{
                      __html:
                        blog.content.length > 120
                          ? blog.content.substring(0, 120) + "..."
                          : blog.content,
                    }}
                  />
                  <Link
                    to={`/blogs/${blog.id}`}
                    className="text-blue-600 font-semibold hover:underline text-sm"
                  >
                    Read More →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default BlogSection;
