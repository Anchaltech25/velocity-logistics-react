import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";

const Blog = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/blogs/${id}`)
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
          <Link
            to="/"
            className="text-gray-800 font-semibold hover:text-gray-900 hover:underline"
          >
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

            {/* Images Slider */}
            {blog.images && blog.images.length > 0 && (
              <Swiper
                modules={[Navigation, Pagination]}
                navigation
                pagination={{ clickable: true }}
                spaceBetween={20}
                slidesPerView={1}
                className="mb-6 rounded-lg"
              >
                {blog.images.map((img, index) => (
                  <SwiperSlide key={index}>
                    <img
                      src={img}
                      alt={`Blog Image ${index + 1}`}
                      className="w-full h-96 object-cover rounded-lg"
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            )}

            {/* Rich Text Content */}
            <div
              className="text-gray-700 leading-relaxed text-lg"
              dangerouslySetInnerHTML={{ __html: blog.content }}
            />

            <div className="mt-10">
              <Link
                to="/#blogs"
                className="text-gray-800 font-semibold hover:text-gray-900 hover:underline"
              >
                ← Back to Blogs
              </Link>
            </div>
          </div>
        </section>
      ) : (
        <p className="text-center py-20">Loading...</p>
      )}

      <Footer />
    </div>
  );
};

export default Blog;
