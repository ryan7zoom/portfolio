"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Moon, Sun } from "lucide-react";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/dist/ScrollToPlugin";

gsap.registerPlugin(ScrollToPlugin);

export function Navbar() {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const isDarkMode = document.documentElement.classList.contains("dark");
    setIsDark(isDarkMode);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.querySelector(id);
    if (target) {
      // Logic for smooth scrolling via GSAP to handle pinned sections
      gsap.to(window, {
        duration: 1,
        scrollTo: { y: target, autoKill: false },
        ease: "power3.inOut",
      });
    }
  };

  const toggleDarkMode = () => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDark(false);
    } else {
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDark(true);
    }
  };

  if (!mounted) return null;

  return (
    <nav suppressHydrationWarning className="fixed top-0 w-full z-50 backdrop-blur-md border-b border-neutral-200/50 dark:border-neutral-800/50 bg-white/80 dark:bg-neutral-900/80">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Updated Brand Name */}
        <Link href="/" className="font-bold text-lg text-black dark:text-white">
          Yeasin Mehedi
        </Link>

        <div className="hidden md:flex gap-8">
          {["about", "projects", "findings", "blog", "contact"].map((item) => (
            <a
              key={item}
              href={`#${item}`}
              /* When "contact" is clicked, we target the specific ID #contact-icons 
                 added to the Hero component to show the user where the email copy button is.
              */
              onClick={(e) => scrollToSection(e, item === "contact" ? "#contact-icons" : `#${item}`)}
              className="text-sm capitalize text-neutral-700 dark:text-neutral-300 hover:text-black dark:hover:text-white transition-colors cursor-pointer"
            >
              {item}
            </a>
          ))}
        </div>

        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
        >
          {isDark ? <Sun size={20} className="text-yellow-500" /> : <Moon size={20} className="text-neutral-700" />}
        </button>
      </div>
    </nav>
  );
}