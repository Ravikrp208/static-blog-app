"use client";
import React from "react";
import Link from "next/link";

export default function ContactPage() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-800 via-blue-700 to-indigo-900 py-20 px-6">
      <div className="max-w-2xl w-full bg-white/10 dark:bg-black/40 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-10 text-center transition-transform transform hover:scale-[1.02] duration-300">
        {/* Title */}
        <h1 className="text-5xl font-extrabold text-white mb-6 drop-shadow-md">
          Contact <span className="text-blue-400">Us</span>
        </h1>

        {/* Divider line */}
        <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-blue-400 mx-auto mb-8 rounded-full"></div>

        {/* Subtitle */}
        <p className="text-lg text-gray-200 leading-relaxed mb-10">
          Have questions, feedback, or collaboration ideas? Fill out the form
          below or send an email — we’d love to hear from you!
        </p>

        {/* Contact Form */}
        <form
          action="#"
          method="POST"
          className="space-y-6 bg-white/10 dark:bg-black/40 p-8 rounded-xl shadow-lg text-left"
        >
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-semibold text-gray-200 mb-2"
            >
              Your Name
            </label>
            <input
              type="text"
              name="name"
              id="name"
              required
              placeholder="Enter your name"
              className="w-full px-4 py-3 bg-white/10 border border-white/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-gray-200 mb-2"
            >
              Email Address
            </label>
            <input
              type="email"
              name="email"
              id="email"
              required
              placeholder="Enter your email"
              className="w-full px-4 py-3 bg-white/10 border border-white/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-sm font-semibold text-gray-200 mb-2"
            >
              Message
            </label>
            <textarea
              name="message"
              id="message"
              rows="4"
              required
              placeholder="Write your message here..."
              className="w-full px-4 py-3 bg-white/10 border border-white/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 text-white py-3 rounded-xl font-semibold text-lg hover:shadow-[0_0_25px_rgba(147,51,234,0.8)] hover:scale-105 transition-all duration-300"
          >
            Send Message
          </button>
        </form>

        {/* Back Button */}
        <div className="mt-10">
          <Link
            href="/"
            className="text-blue-300 hover:text-blue-400 text-sm font-medium transition"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
