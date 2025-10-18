"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { blogs } from "../../data/blogs.js";

export default function BlogDetails() {
  const { slug } = useParams();
  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-950 dark:to-pink-950 flex items-center justify-center">
        <div className="text-center p-20">
          <div className="text-8xl mb-6">😢</div>
          <h1 className="text-4xl font-bold text-red-600 dark:text-red-400 mb-4">
            Blog not found
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg mb-8">
            The blog post you&apos;re looking for doesn&apos;t exist.
          </p>
          <Link
            href="/blog"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
          >
            ← Back to Blogs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-950 dark:via-blue-950 dark:to-indigo-950">
      {/* Hero Section */}
      <div className="relative py-20 px-[8%] bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full bg-gradient-to-r from-white/10 via-blue-500/10 to-purple-500/10"></div>
        </div>
        
        <div className="relative z-10">
          <Link
            href="/blog"
            className="inline-flex items-center text-white/80 hover:text-white transition-colors mb-8"
          >
            <i className="bi bi-arrow-left mr-2"></i>
            Back to Blogs
          </Link>
          
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold mb-6">
              {blog.category}
            </div>
            
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">
              {blog.title}
            </h1>
            
            <div className="flex items-center justify-center space-x-6 text-gray-200">
              <div className="flex items-center space-x-2">
                <i className="bi bi-person-fill"></i>
                <span>{blog.author}</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="bi bi-calendar3"></i>
                <span>{blog.date}</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="bi bi-clock"></i>
                <span>{blog.readTime}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="px-[8%] py-16">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-2xl border border-gray-100 dark:border-gray-700">
            <div className="relative overflow-hidden">
              <Image
                src={blog.image}
                alt={blog.title}
                width={1200}
                height={600}
                className="w-full h-96 md:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            
            <div className="p-8 md:p-12">
              <div className="prose prose-lg dark:prose-invert max-w-none">
                <div className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                  {blog.content}
                </div>
              </div>
              
              {/* Tags */}
              {blog.tags && blog.tags.length > 0 && (
                <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Tags:</h3>
                  <div className="flex flex-wrap gap-2">
                    {blog.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 text-blue-800 dark:text-blue-200 rounded-full text-sm font-medium"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
          
          {/* Navigation */}
          <div className="mt-12 flex justify-center">
            <Link
              href="/blog"
              className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
            >
              <i className="bi bi-arrow-left mr-2"></i>
              <span>Back to All Blogs</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
