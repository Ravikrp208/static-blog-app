"use client";

import Link from "next/link";
import Image from "next/image";
import { blogs } from "../../data/blogs";
import { useParams } from "next/navigation";

export default function CategoryPage() {
  const params = useParams();
  const categorySlug = params.category;
  
  // Convert slug back to category name (capitalize first letter)
  const categoryName = categorySlug.charAt(0).toUpperCase() + categorySlug.slice(1);
  
  // Filter blogs by category
  const categoryBlogs = blogs.filter(blog => 
    blog.category.toLowerCase() === categorySlug.toLowerCase()
  );

  if (categoryBlogs.length === 0) {
    return (
      <div className="px-[8%] py-12 bg-gray-50 dark:bg-black min-h-screen">
        <h1 className="text-3xl font-bold mb-10 text-center dark:text-white">
          Category: {categoryName}
        </h1>
        <div className="text-center">
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            No articles found in this category.
          </p>
          <Link 
            href="/categories" 
            className="text-blue-500 hover:text-blue-400 mt-4 inline-block"
          >
            ← Back to Categories
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="px-[8%] py-12 bg-gray-50 dark:bg-black min-h-screen">
      <div className="mb-8">
        <Link 
          href="/categories" 
          className="text-blue-500 hover:text-blue-400 mb-4 inline-block"
        >
          ← Back to Categories
        </Link>
        <h1 className="text-3xl font-bold dark:text-white">
          Category: {categoryName}
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">
          {categoryBlogs.length} {categoryBlogs.length === 1 ? 'article' : 'articles'} in this category
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {categoryBlogs.map((blog) => (
          <div
            key={blog.id}
            className="bg-white dark:bg-[#111] rounded-xl overflow-hidden shadow-md border dark:border-gray-800 hover:scale-[1.02] transition"
          >
            <Image
              src={blog.image}
              alt={blog.title}
              width={500}
              height={300}
              className="w-full h-56 object-cover"
            />
            <div className="p-5">
              <h2 className="text-xl font-semibold dark:text-white mb-2">
                {blog.title}
              </h2>
              <p className="text-gray-500 text-sm mb-3">{blog.description}</p>
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs text-gray-400">{blog.date}</span>
                <span className="text-xs text-gray-400">{blog.readTime}</span>
              </div>
              <Link
                href={`/blog/${blog.slug}`}
                className="text-yellow-500 hover:text-yellow-400 font-semibold"
              >
                Read More →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
