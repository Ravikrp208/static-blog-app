"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { blogs } from "./data/blogs.js"; // your blog data

export default function HomePage() {
  return (
    <main className="overflow-hidden">
      {/* ✅ Hero Section */}
      <section className="relative flex flex-col items-center justify-center text-center py-32 px-6 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10"></div>
        </div>
        
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-8xl font-extrabold mb-8 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
        >
          Welcome to <br />
          <span className="bg-gradient-to-r from-yellow-400 via-red-400 to-pink-400 bg-clip-text text-transparent">
            TechVerse Blog
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed"
        >
          Discover stories, news, and deep insights from the world of
          <span className="text-yellow-300 font-semibold"> technology</span>, 
          <span className="text-green-300 font-semibold"> startups</span>, and 
          <span className="text-pink-300 font-semibold"> innovation</span>.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-12 flex flex-col sm:flex-row gap-4"
        >
          <Link
            href="/blog"
            className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
          >
            <i className="bi bi-rocket mr-2 relative z-10"></i>
            <span className="relative z-10">Explore Blogs</span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur opacity-30 group-hover:opacity-50 transition-opacity"></div>
          </Link>
          
          <Link
            href="/categories"
            className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white border-2 border-white/30 rounded-full hover:bg-white/10 transition-all duration-300 transform hover:scale-105 backdrop-blur-sm"
          >
            <i className="bi bi-folder mr-2 relative z-10"></i>
            <span className="relative z-10">Browse Categories</span>
          </Link>
        </motion.div>

        {/* Floating Image Animation */}
        <motion.div
          initial={{ y: 0 }}
          animate={{ y: [0, -20, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-0 right-[10%] hidden md:block"
        >
          <Image
            src="https://images.unsplash.com/photo-1518770660439-4636190af475"
            width={400}
            height={400}
            alt="floating-tech"
            className="rounded-3xl shadow-2xl"
          />
        </motion.div>
      </section>

      {/* ✅ Trending Topics */}
      <section className="py-24 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-blue-900 dark:to-indigo-900">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent mb-4"
          >
            🔥 Trending Topics
          </motion.h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
            Explore what&apos;s trending in tech & business. Click on any topic to discover amazing content.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 px-8">
          {[
            { name: "Technology", icon: "bi-laptop", color: "from-blue-500 to-cyan-500" },
            { name: "Startups", icon: "bi-rocket", color: "from-green-500 to-emerald-500" },
            { name: "AI", icon: "bi-robot", color: "from-purple-500 to-violet-500" },
            { name: "Travel", icon: "bi-airplane", color: "from-orange-500 to-yellow-500" },
            { name: "Business", icon: "bi-briefcase", color: "from-indigo-500 to-blue-500" },
            { name: "Health", icon: "bi-heart-pulse", color: "from-pink-500 to-rose-500" }
          ].map((topic, i) => (
            <motion.div
              key={topic.name}
              initial={{ opacity: 0, y: 30, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="group relative cursor-pointer"
            >
              <div className={`bg-gradient-to-r ${topic.color} p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform group-hover:rotate-1`}>
                <div className="text-center">
                  <div className="text-3xl mb-2">
                    <i className={`bi ${topic.icon}`}></i>
                  </div>
                  <div className="text-white font-semibold text-lg">#{topic.name}</div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ✅ Latest Blogs Section */}
      <section className="py-24 px-[8%] bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-gray-950 dark:via-gray-900 dark:to-indigo-950">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"
        >
          📰 Latest Blogs
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {blogs.slice(0, 3).map((blog, index) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative"
            >
              <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform group-hover:rotate-1 border border-gray-100 dark:border-gray-700">
                <div className="relative overflow-hidden">
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    width={500}
                    height={300}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-4 left-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {blog.category}
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {blog.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">
                    {blog.description}
                  </p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <span><i className="bi bi-person-fill mr-1"></i>{blog.author}</span>
                      <span>•</span>
                      <span><i className="bi bi-calendar3 mr-1"></i>{blog.date}</span>
                    </div>
                    <span className="text-sm text-gray-500"><i className="bi bi-clock mr-1"></i>{blog.readTime}</span>
                  </div>
                  
                  <Link
                    href={`/blog/${blog.slug}`}
                    className="group/link inline-flex items-center text-blue-600 dark:text-blue-400 font-semibold hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                  >
                    <span>Read More</span>
                    <span className="ml-2 group-hover/link:translate-x-1 transition-transform">→</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            href="/blog"
            className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
          >
            <i className="bi bi-journal-text mr-2 relative z-10"></i>
            <span className="relative z-10">View All Blogs</span>
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full blur opacity-30 group-hover:opacity-50 transition-opacity"></div>
          </Link>
        </motion.div>
      </section>
    </main>
  );
}

