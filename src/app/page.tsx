import {
  ArrowUpRight,
  FileText,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import ProjectCard from "@/components/ProjectCard";
import SecretLab from "@/components/SecretLab";
import {
  FEATURED_PROJECTS,
  LINKS,
  MORE_PROJECTS,
  RESEARCH_PAPERS,
} from "@/lib/constants";

const TOOLS = [
  "Python",
  "PyTorch",
  "NumPy",
  "pandas",
  "llama.cpp",
  "Kotlin",
  "TypeScript",
  "React",
  "Next.js",
  "Git",
];

export default function Home() {
  return (
    <>
      <Navbar />

      <main id="top">
        <Hero />

        <section id="work" className="section">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="kicker">01 / selected work</p>
                <h2 className="section-title">Selected work</h2>
              </div>
              <p className="section-note">
                Four projects, each with a question I could test and a result I
                can point to. The links go to code, reports and a live
                dashboard.
              </p>
            </div>

            <SecretLab />

            <div className="project-grid">
              {FEATURED_PROJECTS.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>

            <div className="more">
              <div className="more-head">
                <p className="more-title">More on GitHub</p>
                <a
                  href={LINKS.github}
                  target="_blank"
                  rel="noreferrer"
                  className="more-all"
                >
                  All repositories
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
              <div className="more-list">
                {MORE_PROJECTS.map((project) => (
                  <a
                    key={project.href}
                    className="more-item"
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>
                      <strong>{project.name}</strong>
                      <small>{project.note}</small>
                    </span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="research" className="section">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="kicker">02 / reports and notes</p>
                <h2 className="section-title">Reports and notes</h2>
              </div>
              <p className="section-note">
                Longer writeups with methods, results and the things that did
                not go as expected.
              </p>
            </div>

            <div className="paper-list">
              {RESEARCH_PAPERS.map((paper) => (
                <article className="paper" key={paper.id}>
                  <p className="paper-year">{paper.year}</p>
                  <div className="paper-main">
                    <h3>
                      <a
                        href={paper.file}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {paper.title}
                      </a>
                    </h3>
                    <p>{paper.description}</p>
                  </div>
                  <div className="paper-actions">
                    <a
                      href={paper.file}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Read PDF: ${paper.title}`}
                    >
                      <FileText size={15} aria-hidden="true" />
                      PDF
                    </a>
                    <a
                      href={paper.code}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Code for ${paper.title}`}
                    >
                      Code
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="kicker">03 / about</p>
                <h2 className="section-title">About</h2>
              </div>
            </div>

            <div className="about-grid">
              <div className="about-copy">
                <p>
                  I&apos;m a computer science graduate and an MSc student in
                  Xi&apos;an, China. My recent work is on multimodal learning:
                  how models behave when one input is missing. I also run small
                  experiments on language model security and build Android
                  tools when an idea sticks.
                </p>
                <p>
                  I care about results that can be checked. Most of what I
                  publish comes with the code, the raw output and a short
                  report.
                </p>
                <p>
                  Outside coursework, I follow football, watch films and fix old
                  Android phones.
                </p>
              </div>

              <aside className="about-side" aria-label="Details">
                <div>
                  <p className="about-label">Currently</p>
                  <p className="about-value">
                    MSc Computer Science
                    <br />
                    Xi&apos;an University of Posts and Telecommunications
                  </p>
                </div>

                <div>
                  <p className="about-label">Working with</p>
                  <ul className="tool-list" aria-label="Tools">
                    {TOOLS.map((tool) => (
                      <li key={tool}>{tool}</li>
                    ))}
                  </ul>
                </div>

                <a
                  className="text-link"
                  href={LINKS.cv}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FileText size={15} aria-hidden="true" />
                  Download CV (PDF)
                </a>
              </aside>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="wrap">
            <p className="kicker">04 / contact</p>
            <h2 className="contact-title">Have a question about the work?</h2>
            <p className="contact-lede">
              Email is the quickest way to reach me. I&apos;m happy to share
              data, code or more detail about any of these projects.
            </p>
            <div className="contact-links">
              <a className="btn btn-primary" href={`mailto:${LINKS.email}`}>
                <Mail size={17} aria-hidden="true" />
                {LINKS.email}
              </a>
              <a
                className="btn btn-ghost"
                href={LINKS.github}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={17} aria-hidden="true" />
                GitHub
              </a>
              <a
                className="btn btn-ghost"
                href={LINKS.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={17} aria-hidden="true" />
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <span>© 2026 Yeasin Mehadhi</span>
          <span>
            Built with Next.js.{" "}
            <a
              href="https://github.com/ryan7zoom/portfolio"
              target="_blank"
              rel="noreferrer"
            >
              Source
            </a>
          </span>
        </div>
      </footer>
    </>
  );
}
