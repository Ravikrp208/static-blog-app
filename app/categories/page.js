"use client";

import Link from "next/link";
import { blogs } from "../data/blogs";

export default function CategoriesPage() {
  // Get unique categories and count blogs in each
  const categoryCounts = blogs.reduce((acc, blog) => {
    acc[blog.category] = (acc[blog.category] || 0) + 1;
    return acc;
  }, {});

  const categories = Object.keys(categoryCounts).sort();

  const categoryColors = {
    "AI": "from-purple-500 to-violet-600",
    "Tech": "from-blue-500 to-cyan-600",
    "Security": "from-red-500 to-pink-600",
    "Design": "from-pink-500 to-rose-600",
    "Health": "from-green-500 to-emerald-600",
    "Apps": "from-orange-500 to-yellow-600",
    "Work": "from-indigo-500 to-blue-600",
    "Fintech": "from-teal-500 to-green-600",
    "Startups": "from-yellow-500 to-orange-600",
    "Enterprise": "from-gray-500 to-slate-600",
    "Travel": "from-sky-500 to-blue-600"
  };

  const categoryIcons = {
    "AI": "bi-robot",
    "Tech": "bi-laptop",
    "Security": "bi-shield-lock",
    "Design": "bi-palette",
    "Health": "bi-heart-pulse",
    "Apps": "bi-phone",
    "Work": "bi-briefcase",
    "Fintech": "bi-currency-dollar",
    "Startups": "bi-rocket",
    "Enterprise": "bi-building",
    "Travel": "bi-airplane"
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-950 dark:via-blue-950 dark:to-indigo-950">
      {/* Hero Section */}
      <div className="relative py-20 px-[8%] bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full bg-gradient-to-r from-white/10 via-blue-500/10 to-purple-500/10"></div>
        </div>
        
        <div className="relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">
            📂 Blog Categories
          </h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Explore our {categories.length} categories and discover amazing content tailored to your interests
          </p>
        </div>
      </div>
      
      {/* Categories Grid */}
      <div className="px-[8%] py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((category, index) => (
            <Link
              key={category}
              href={`/categories/${category.toLowerCase()}`}
              className="group relative block"
            >
              <div className={`bg-gradient-to-br ${categoryColors[category] || 'from-gray-500 to-gray-600'} rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform group-hover:-translate-y-2 group-hover:rotate-1 text-white overflow-hidden relative`}>
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-30">
                  <div className="w-full h-full bg-gradient-to-br from-white/10 to-transparent"></div>
                </div>
                
                <div className="relative z-10 text-center">
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    <i className={`bi ${categoryIcons[category] || "bi-folder"}`}></i>
                  </div>
                  <h2 className="text-2xl font-bold mb-2 group-hover:text-yellow-300 transition-colors">
                    {category}
                  </h2>
                  <p className="text-white/80 text-sm font-medium">
                    {categoryCounts[category]} {categoryCounts[category] === 1 ? 'article' : 'articles'}
                  </p>
                </div>
                
                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </Link>
          ))}
        </div>
        
        {/* Bottom Section */}
        <div className="mt-16 text-center">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-100 dark:border-gray-700 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center justify-center gap-2">
              <i className="bi bi-search"></i>
              Can&apos;t find what you&apos;re looking for?
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Browse all our articles or use the search feature to find specific content.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/blog"
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
              >
                <i className="bi bi-journal-text mr-2"></i>
                View All Blogs
              </Link>
              <Link
                href="/"
                className="inline-flex items-center px-6 py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-full font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-300"
              >
                <i className="bi bi-house mr-2"></i>
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
