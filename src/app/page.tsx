"use client";

import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Findings from "@/components/Findings";

export default function Home() {
  return (
    <main suppressHydrationWarning>
      <Hero />
      <Projects />
      <Findings />
    </main>
  );
}