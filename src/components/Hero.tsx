"use client";

import { useRef, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import Image from "next/image";
import { SOCIAL_LINKS } from "@/lib/constants";
import { Github, Linkedin, Mail, Check } from "lucide-react";

// Prevent server-side rendering of the avatar image
const AvatarImage = dynamic(
  () => Promise.resolve(() => (
    <Image
      src="/images/avatar.jpg"
      alt="Yeasin Mehedi"
      fill
      className="object-cover"
      priority
    />
  )),
  { ssr: false }
);

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);
  const email = "yeasinryan008@gmail.com";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy!", err);
    }
  };

  useEffect(() => {
    setMounted(true);
    const ctx = gsap.context(() => {
      gsap.from(".animate-in", {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 1.2,
        ease: "power4.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  if (!mounted) {
    return (
      <section
        suppressHydrationWarning
        ref={containerRef}
        id="about"
        className="max-w-7xl mx-auto px-6 pt-32 pb-20 min-h-[80vh] flex flex-col justify-center"
      >
        <div className="flex flex-col md:flex-row items-center md:items-start gap-12">
          <div className="animate-in flex-shrink-0">
            <div suppressHydrationWarning className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-white/5 shadow-2xl bg-neutral-800">
              {/* Empty placeholder - no Image on server */}
            </div>
          </div>

          <div className="animate-in flex-1 text-center md:text-left">
            <h1 className="text-6xl md:text-8xl font-bold text-white tracking-tighter mb-4">
              Yeasin Mehedi
            </h1>
            
            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-medium text-neutral-300 tracking-tight">
                Computer Science '23
              </h2>
              
              <div className="max-w-2xl text-lg md:text-xl text-neutral-500 leading-relaxed italic">
                <p className="mb-2">"Searching for my quantum of solace."</p>
                <p className="not-italic text-neutral-400">
                  CS grad, Android enthusiast, and data nerd who loves football, movies, and helping people. Currently prepping for an MSc.
                </p>
              </div>
            </div>

            <div id="contact" className="flex gap-6 mt-8 justify-center md:justify-start items-center" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      suppressHydrationWarning
      ref={containerRef}
      id="about"
      className="max-w-7xl mx-auto px-6 pt-32 pb-20 min-h-[80vh] flex flex-col justify-center"
    >
      <div className="flex flex-col md:flex-row items-center md:items-start gap-12">
        <div className="animate-in flex-shrink-0">
          <div suppressHydrationWarning className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-white/5 shadow-2xl">
            <AvatarImage />
          </div>
        </div>

        <div className="animate-in flex-1 text-center md:text-left">
          <h1 className="text-6xl md:text-8xl font-bold text-white tracking-tighter mb-4">
            Yeasin Mehedi
          </h1>
          
          <div className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-medium text-neutral-300 tracking-tight">
              Computer Science '23
            </h2>
            
            <div className="max-w-2xl text-lg md:text-xl text-neutral-500 leading-relaxed italic">
              <p className="mb-2">"Searching for my quantum of solace."</p>
              <p className="not-italic text-neutral-400">
                CS grad, Android enthusiast, and data nerd who loves football, movies, and helping people. Currently prepping for an MSc.
              </p>
            </div>
          </div>

          <div id="contact" className="flex gap-6 mt-8 justify-center md:justify-start items-center">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-500 hover:text-white transition-colors p-1"
              >
                {link.name === "GitHub" ? <Github size={24} /> : <Linkedin size={24} />}
              </a>
            ))}

            <button
              onClick={handleCopyEmail}
              className="relative text-neutral-500 hover:text-white transition-colors p-1 group flex items-center"
            >
              {copied ? <Check size={24} className="text-green-500" /> : <Mail size={24} />}
              
              <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-neutral-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10">
                {copied ? "Copied!" : "Copy Email"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}