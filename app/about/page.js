"use client";
import React from "react";
import Link from "next/link";

export default function AboutPage() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-800 via-blue-700 to-indigo-900 py-20 px-6">
      <div className="max-w-3xl w-full bg-white/10 dark:bg-black/40 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-10 text-center transition-transform transform hover:scale-[1.02] duration-300">
        {/* Title */}
        <h1 className="text-5xl font-extrabold text-white mb-6 drop-shadow-md">
          About <span className="text-blue-400">StaticBlog</span>
        </h1>

        {/* Subtitle Line */}
        <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-blue-400 mx-auto mb-8 rounded-full"></div>

        {/* Paragraphs */}
        <p className="text-lg text-gray-200 leading-relaxed mb-6">
          Welcome to <strong className="text-blue-300">StaticBlog</strong> — a
          simple, fast, and modern blogging platform built with{" "}
          <span className="text-yellow-300 font-semibold">Next.js</span> and{" "}
          <span className="text-yellow-300 font-semibold">Tailwind CSS</span>.
        </p>

        <p className="text-lg text-gray-200 leading-relaxed mb-6">
          The goal of this blog is to share insights, tutorials, and ideas about
          <span className="text-purple-300"> web development</span>,{" "}
          <span className="text-purple-300">design systems</span>, and{" "}
          <span className="text-purple-300">coding best practices</span>.
          Whether you’re a beginner or an experienced developer, you’ll find
          something valuable here.
        </p>

        <p className="text-lg text-gray-200 leading-relaxed">
          Built with ❤️ by <strong className="text-blue-300">Ravi</strong> — I
          love creating modern web experiences and helping others learn. Thanks
          for being here!
        </p>

        {/* Call-to-Action Button */}
        <div className="mt-10">
          <Link
            href="/"
            className="inline-block bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 text-white px-6 py-3 rounded-xl font-semibold text-lg hover:shadow-[0_0_25px_rgba(147,51,234,0.8)] hover:scale-105 transition-all duration-300"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
