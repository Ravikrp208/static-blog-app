"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import whatapp from "./Assets/whatapp.jpg"; // ✅ Ensure the image path is correct

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "Home", href: "/", icon: "bi-house" },
    { name: "All Blogs", href: "/blog", icon: "bi-journal-text" },
    { name: "Categories", href: "/categories", icon: "bi-folder" },
    { name: "About", href: "/about", icon: "bi-info-circle" },
    { name: "Contact", href: "/contact", icon: "bi-envelope" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b-2 border-transparent 
      ${
        isScrolled
          ? "bg-white/90 dark:bg-black/80 shadow-md backdrop-blur-md"
          : "bg-white dark:bg-black"
      }`}
    >
      <nav className="flex items-center justify-between px-[8%] py-3">
        {/* ✅ Brand Logo */}
        <div className="flex items-center gap-3">
          <div className="relative group">
            <Image
              src={whatapp}
              alt="Logo"
              height={46}
              width={46}
              className="rounded-full border-2 border-blue-500 
                         transition-all duration-300 transform group-hover:scale-110 
                         group-hover:border-purple-500 group-hover:shadow-[0_0_10px_rgba(168,85,247,0.7)]"
            />
          </div>

          <Link
            href="/"
            className="text-2xl font-extrabold text-blue-600 dark:text-yellow-400 hover:text-purple-500 transition-all"
          >
            Static<span className="text-gray-800 dark:text-white">Blog</span>
          </Link>
        </div>

        {/* ✅ Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="flex items-center gap-2 text-lg font-semibold text-gray-800 dark:text-gray-200 hover:text-blue-600 dark:hover:text-yellow-400 transition-colors"
              >
                <i className={`bi ${link.icon}`}></i>
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* ✅ Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-3xl text-gray-800 dark:text-gray-200"
          aria-label="Toggle Menu"
        >
          <i className={`bi ${menuOpen ? "bi-x-lg" : "bi-list"}`}></i>
        </button>
      </nav>

      {/* ✅ Mobile Dropdown */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-white dark:bg-black shadow-md flex flex-col items-center py-4 md:hidden animate-slideDown">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 py-2 text-lg font-semibold text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-yellow-400 transition-colors"
            >
              <i className={`bi ${link.icon}`}></i>
              {link.name}
            </Link>
          ))}
        </div>
      )}

      {/* ✅ Bottom Gradient Border */}
      <div className="h-[3px] w-full bg-gradient-to-r from-purple-600 via-blue-600 to-purple-600"></div>
    </header>
  );
};

export default Navbar;
