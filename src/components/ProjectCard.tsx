"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function ProjectCard({
  title,
  description,
  image,
  github,
}: any) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <a
      href={github}
      target="_blank"
      rel="noopener noreferrer"
      className="project-card block flex-shrink-0 w-[380px] h-[420px] bg-neutral-800/40 backdrop-blur-xl border border-white/10 rounded-[2rem] overflow-hidden transition-all duration-300 hover:scale-[1.02] group"
    >
      <div className="relative w-full h-[240px] p-3">
        <div suppressHydrationWarning className="relative w-full h-full rounded-[1.5rem] overflow-hidden bg-neutral-900">
          {mounted && (
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              suppressHydrationWarning
            />
          )}
        </div>
      </div>

      <div className="px-7 pt-2 flex flex-col h-[180px]">
        <div className="flex justify-between items-center mb-1">
          <h3 className="text-xl font-bold text-white tracking-tight">{title}</h3>
          <span className="text-neutral-500 group-hover:text-white transition-colors text-xs">↗</span>
        </div>
        
        <p className="text-xs text-neutral-400 line-clamp-2 mb-4 leading-relaxed">
          {description}
        </p>
        
        <div className="mt-auto pb-6">
          <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest group-hover:text-blue-400 transition-colors">
            View on GitHub
          </span>
        </div>
      </div>
    </a>
  );
}