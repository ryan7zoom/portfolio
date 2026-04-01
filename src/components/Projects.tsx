"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { PROJECTS } from "@/lib/constants";
import ProjectCard from "./ProjectCard";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const horizontalSectionRef = useRef<HTMLElement>(null);
  const horizontalScrollingRowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const totalRowWidth = horizontalScrollingRowRef.current?.scrollWidth || 0;
    const viewportWidth = window.innerWidth;
    
    // amountToScroll represents the hidden width of the row that needs to move left.
    // Example: If the row is 2000px and the screen is 1000px, we scroll 1000px.
    const amountToScroll = totalRowWidth - viewportWidth;

    const horizontalScrollAnimation = gsap.to(horizontalScrollingRowRef.current, {
      x: -amountToScroll,
      ease: "none",
      scrollTrigger: {
        trigger: horizontalSectionRef.current,
        pin: true,
        scrub: 1,
        start: "top top",
        end: () => `+=${totalRowWidth}`,
        invalidateOnRefresh: true,
      },
    });

    return () => {
      horizontalScrollAnimation.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section 
      suppressHydrationWarning
      id="projects" 
      ref={horizontalSectionRef} 
      className="overflow-hidden bg-neutral-900 h-screen"
    >
      {/* flex-col justify-center centers the cards vertically in the 100vh height.
          Example: On a 1080p screen, the 420px cards will have ~330px of space above and below them.
      */}
      <div className="h-full w-full flex flex-col justify-center">
        <div className="w-full text-center pb-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tighter">
            Featured Projects
          </h2>
          <p className="text-neutral-500 text-[10px] uppercase tracking-[0.3em] mt-2">
            Scroll to explore
          </p>
        </div>
        
        {/* pl-[10vw] pushes the first card 10% into the screen from the left.
            h-[420px] matches the ProjectCard height exactly to prevent layout shifting.
        */}
        <div 
          ref={horizontalScrollingRowRef} 
          className="flex gap-10 items-center pl-[10vw] pr-[10vw] w-max h-[420px]"
        >
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}