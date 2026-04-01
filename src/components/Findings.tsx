"use client";

import { useState, useEffect } from "react";
import { Download, FileText } from "lucide-react";
import { RESEARCH_PAPERS } from "@/lib/constants";

export default function Findings() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section suppressHydrationWarning id="findings" className="w-full bg-white dark:bg-neutral-900 py-20">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-black dark:text-white mb-2">
          Research & Findings
        </h2>
        <p className="text-neutral-600 dark:text-neutral-400 mb-12">
          My research papers and academic findings
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {RESEARCH_PAPERS.map((paper) => (
            <div
              key={paper.id}
              className="bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg p-8 flex flex-col gap-4 hover:border-neutral-300 dark:hover:border-neutral-600 transition-colors"
            >
              {/* Icon and Date */}
              <div className="flex items-start justify-between">
                <div className="p-3 bg-white dark:bg-neutral-900 rounded-lg">
                  {mounted && <FileText size={24} className="text-black dark:text-white" />}
                </div>
                <span className="text-sm text-neutral-500 dark:text-neutral-400">
                  {paper.date}
                </span>
              </div>

              {/* Title and Description */}
              <div>
                <h3 className="text-xl font-bold text-black dark:text-white mb-2">
                  {paper.title}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  {paper.description}
                </p>
              </div>

              {/* Download Button */}
              <a
                href={paper.file}
                download
                className="mt-4 flex items-center gap-2 px-4 py-2 bg-black dark:bg-white text-white dark:text-black rounded-lg hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-colors font-medium text-sm w-fit"
              >
                {mounted && <Download size={16} />}
                Download PDF
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}