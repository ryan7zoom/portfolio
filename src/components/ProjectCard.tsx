import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { FeaturedProject } from "@/lib/constants";

export default function ProjectCard({ project }: { project: FeaturedProject }) {
  return (
    <article className="project">
      <div className="project-media">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 760px) 100vw, (max-width: 1060px) 50vw, 370px"
          className="project-image"
        />
      </div>

      <div className="project-body">
        <p className="card-kicker">{project.kicker}</p>
        <h3>{project.title}</h3>

        <p className="project-stat">
          <strong>{project.stat}</strong>
          <span>{project.statLabel}</span>
        </p>

        <p className="project-desc">{project.blurb}</p>

        <div className="project-foot">
          <span className="project-tags">{project.tags.join(" / ")}</span>
          <span className="project-links">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
              >
                {link.label}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ))}
          </span>
        </div>
      </div>
    </article>
  );
}
