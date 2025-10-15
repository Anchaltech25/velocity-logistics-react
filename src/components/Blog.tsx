import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const Blog = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`https://fastgrowingtransport.com.au/admin/api/blogs/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setBlog(data.data);
        else setError("Blog not found");
      })
      .catch((err) => {
        console.error(err);
        setError("Error fetching blog");
      });
  }, [id]);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {error ? (
        <section className="py-20 text-center">
          <h2 className="text-3xl font-bold mb-6">{error}</h2>
          <Link to="/" className="text-blue-600 font-semibold hover:underline">
            Back to Blogs
          </Link>
        </section>
      ) : blog ? (
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 max-w-3xl">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              {blog.title}
            </h1>
            <p className="text-gray-600 text-sm mb-6">
              By <span className="font-medium">{blog.author}</span> •{" "}
              {new Date(blog.created_at).toLocaleDateString()}
            </p>

            {blog.image && (
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-96 object-cover rounded-lg mb-6"
              />
            )}

            <div className="text-gray-700 leading-relaxed text-lg whitespace-pre-line">
              {blog.content}
            </div>

            <div className="mt-10">
              <Link
                to="/#blogs"
                className="text-blue-600 font-semibold hover:underline"
              >
                ← Back to Blogs
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      <Footer />
    </div>
  );
};

export default Blog;
