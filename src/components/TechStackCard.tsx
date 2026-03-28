"use client";

import { TECH_STACK } from "@/lib/constants";
import { useState } from "react";

export default function TechStackCard() {
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  return (
    <div className="md:col-span-1 h-full bg-white dark:bg-neutral-800 border border-neutral-200/50 dark:border-neutral-700/50 rounded-lg p-8 shadow-sm">
      <h3 className="text-sm font-bold text-black dark:text-white mb-6 uppercase tracking-wide">
        Tech Stack
      </h3>

      {/* Grid container with forced aspect ratio to prevent "random shit" layout */}
      <div className="grid grid-cols-4 gap-4">
        {TECH_STACK.map((tech) => (
          <div
            key={tech.name}
            onMouseEnter={() => setHoveredTech(tech.name)}
            onMouseLeave={() => setHoveredTech(null)}
            className="flex items-center justify-center aspect-square rounded-lg bg-neutral-50 dark:bg-neutral-900/50 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-all duration-200 cursor-pointer group relative"
          >
            {/* The "R, N, T" letters now centered and styled */}
            <div className="flex flex-col items-center justify-center">
              <span className="text-xl font-bold text-neutral-400 dark:text-neutral-500 group-hover:text-black dark:group-hover:text-white transition-colors">
                {tech.name.charAt(0)}
              </span>
              {/* Optional: tiny label that appears on hover for clarity */}
              <span className="text-[8px] absolute bottom-1 opacity-0 group-hover:opacity-100 transition-opacity text-neutral-500 uppercase tracking-tighter">
                {tech.name.substring(0, 3)}
              </span>
            </div>

            {/* Tooltip - Higher Z-index to ensure it shows over other cards */}
            {hoveredTech === tech.name && (
              <div className="absolute z-50 bottom-full mb-2 px-2 py-1 bg-black dark:bg-white text-white dark:text-black text-xs rounded shadow-lg whitespace-nowrap pointer-events-none">
                {tech.name}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}