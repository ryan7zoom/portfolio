"use client";

import Image from "next/image";

export default function ProjectCard({
  title,
  description,
  image,
  github,
}: any) {
  return (
    <a
      href={github}
      target="_blank"
      rel="noopener noreferrer"
      // h-[420px] sets the card height to exactly 420 pixels. 
      // Example: Even if the description is only one line, the card remains 420px tall.
      className="project-card block flex-shrink-0 w-[380px] h-[420px] bg-neutral-800/40 backdrop-blur-xl border border-white/10 rounded-[2rem] overflow-hidden transition-all duration-300 hover:scale-[1.02] group"
    >
      {/* h-[240px] forces the image area to a specific height. 
          Example: A vertical phone screenshot will be cropped at the top/bottom to fill this 240px horizontal box.
      */}
      <div className="relative w-full h-[240px] p-3">
        <div className="relative w-full h-full rounded-[1.5rem] overflow-hidden bg-neutral-900">
          <Image
            src={image}
            alt={title}
            fill
            // object-cover ensures the image fills the 240px box without distorting the card width.
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </div>

      {/* h-[180px] handles the remaining card space (420px total - 240px image). */}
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