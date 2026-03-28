"use client";

import Image from "next/image";
import { Github, Linkedin } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/constants";

export default function AboutCard() {
  return (
    <div className="md:col-span-2 bg-white dark:bg-neutral-800 border border-neutral-200/50 dark:border-neutral-700/50 rounded-lg p-8 flex gap-8">
      {/* Avatar */}
      <div className="flex-shrink-0">
        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-neutral-300 to-neutral-400 dark:from-neutral-600 dark:to-neutral-700 overflow-hidden flex items-center justify-center">
          <Image
            src="/images/avatar.jpg"
            alt="Ryan"
            width={120}
            height={120}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex-grow flex flex-col justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2 text-black dark:text-white">
            Ryan
          </h1>
          <h2 className="text-lg text-neutral-600 dark:text-neutral-400 mb-4">
            Computer Science &apos;27 @ UC Berkeley
          </h2>
          <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed text-sm">
            Full-stack developer passionate about building high-performance web
            applications. Experienced with React, Next.js, and modern web
            technologies. Always learning and pushing the boundaries of web
            development.
          </p>
        </div>

        {/* Social Links */}
        <div className="flex gap-4 mt-6">
          {SOCIAL_LINKS.map((link) => {
            const Icon = link.icon === "Github" ? Github : Linkedin;
            return (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
                aria-label={link.name}
              >
                <Icon size={20} />
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}